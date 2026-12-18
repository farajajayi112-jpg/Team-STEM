import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EMOTIVE_STAGES,
  EmotiveStage,
  PresentationMode,
  TOTAL_SESSION_SECONDS,
  getStageForElapsed,
} from '../data/emotiveStages';

export type SessionStatus = 'welcome' | 'running' | 'paused' | 'completed';
export type CompletionOutcome = 'yes' | 'no' | null;

interface PersistedSession {
  status: SessionStatus;
  mode: PresentationMode;
  startedAtMs: number;
  pausedElapsedMs: number;
  outcome: CompletionOutcome;
}

const STORAGE_KEY = 'emotive_procedure_session_v1';
const TOTAL_MS = TOTAL_SESSION_SECONDS * 1000;

function loadPersistedSession(): PersistedSession {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        status: 'welcome',
        mode: 'voice',
        startedAtMs: 0,
        pausedElapsedMs: 0,
        outcome: null,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedSession>;
    const status: SessionStatus =
      parsed.status === 'running' ||
      parsed.status === 'paused' ||
      parsed.status === 'completed'
        ? parsed.status
        : 'welcome';
    const mode: PresentationMode =
      parsed.mode === 'animation' || parsed.mode === 'reading' || parsed.mode === 'voice'
        ? parsed.mode
        : 'voice';
    const startedAtMs = typeof parsed.startedAtMs === 'number' ? parsed.startedAtMs : 0;
    const pausedElapsedMs =
      typeof parsed.pausedElapsedMs === 'number' ? parsed.pausedElapsedMs : 0;
    const outcome: CompletionOutcome =
      parsed.outcome === 'yes' || parsed.outcome === 'no' ? parsed.outcome : null;

    if (status === 'running' && Date.now() - startedAtMs >= TOTAL_MS) {
      return {
        status: 'completed',
        mode,
        startedAtMs,
        pausedElapsedMs: TOTAL_MS,
        outcome,
      };
    }

    return { status, mode, startedAtMs, pausedElapsedMs, outcome };
  } catch {
    return {
      status: 'welcome',
      mode: 'voice',
      startedAtMs: 0,
      pausedElapsedMs: 0,
      outcome: null,
    };
  }
}

function savePersistedSession(session: PersistedSession) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors
  }
}

export interface TimerEvents {
  onStageEnter?: (stage: EmotiveStage, isInitialStart: boolean) => void;
  onStageWarning30?: (stage: EmotiveStage) => void;
  onStageWarning10?: (stage: EmotiveStage) => void;
  onStageComplete?: (completedStage: EmotiveStage, nextStage: EmotiveStage) => void;
  onSessionComplete?: () => void;
}

export function useEmotiveTimer(events: TimerEvents) {
  const initial = useRef<PersistedSession>(loadPersistedSession());

  const [status, setStatus] = useState<SessionStatus>(initial.current.status);
  const [mode, setModeState] = useState<PresentationMode>(initial.current.mode);
  const [outcome, setOutcomeState] = useState<CompletionOutcome>(initial.current.outcome);
  const [elapsedMs, setElapsedMs] = useState<number>(() => {
    if (initial.current.status === 'running') {
      return Math.min(TOTAL_MS, Math.max(0, Date.now() - initial.current.startedAtMs));
    }
    if (initial.current.status === 'completed') {
      return TOTAL_MS;
    }
    return initial.current.pausedElapsedMs;
  });

  const startedAtRef = useRef<number>(initial.current.startedAtMs);
  const pausedElapsedRef = useRef<number>(initial.current.pausedElapsedMs);
  const eventsRef = useRef<TimerEvents>(events);
  eventsRef.current = events;

  // Track which stage cues have already been announced for this active window
  const announcedStageRef = useRef<number>(
    initial.current.status === 'running' || initial.current.status === 'paused'
      ? getStageForElapsed(
          initial.current.status === 'running'
            ? Math.floor((Date.now() - initial.current.startedAtMs) / 1000)
            : Math.floor(initial.current.pausedElapsedMs / 1000)
        ).stageIndex
      : -1
  );
  const warned30Ref = useRef<Set<number>>(new Set());
  const warned10Ref = useRef<Set<number>>(new Set());
  const completedEmittedRef = useRef<boolean>(initial.current.status === 'completed');

  // Persist whenever core state changes
  useEffect(() => {
    savePersistedSession({
      status,
      mode,
      startedAtMs: startedAtRef.current,
      pausedElapsedMs: pausedElapsedRef.current,
      outcome,
    });
  }, [status, mode, outcome]);

  // Wake Lock to prevent mobile screen sleep during active session
  useEffect(() => {
    let sentinel: { release: () => Promise<void> } | null = null;
    const requestWakeLock = async () => {
      if (status !== 'running') return;
      try {
        const nav = navigator as unknown as {
          wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
        };
        if (nav.wakeLock) {
          sentinel = await nav.wakeLock.request('screen');
        }
      } catch {
        // Ignore unsupported or battery-saver restrictions
      }
    };
    requestWakeLock();

    const handleVis = () => {
      if (document.visibilityState === 'visible' && status === 'running') {
        requestWakeLock();
      }
    };
    document.addEventListener('visibilitychange', handleVis);
    return () => {
      document.removeEventListener('visibilitychange', handleVis);
      if (sentinel) {
        sentinel.release().catch(() => {});
      }
    };
  }, [status]);

  // Timestamp-based tick & background recovery
  useEffect(() => {
    if (status !== 'running') return;

    const syncClock = () => {
      const now = Date.now();
      const nextElapsed = Math.min(TOTAL_MS, Math.max(0, now - startedAtRef.current));
      setElapsedMs(nextElapsed);

      if (nextElapsed >= TOTAL_MS) {
        pausedElapsedRef.current = TOTAL_MS;
        setStatus('completed');
        if (!completedEmittedRef.current) {
          completedEmittedRef.current = true;
          eventsRef.current.onSessionComplete?.();
        }
        return;
      }

      const elapsedSeconds = Math.floor(nextElapsed / 1000);
      const { stage, stageIndex, stageRemaining } = getStageForElapsed(elapsedSeconds);

      if (announcedStageRef.current !== stageIndex) {
        const prevIdx = announcedStageRef.current;
        announcedStageRef.current = stageIndex;
        if (prevIdx >= 0 && prevIdx < stageIndex && prevIdx < EMOTIVE_STAGES.length) {
          eventsRef.current.onStageComplete?.(EMOTIVE_STAGES[prevIdx], stage);
        } else {
          eventsRef.current.onStageEnter?.(stage, false);
        }
      }

      if (stageRemaining <= 30 && stageRemaining > 12 && !warned30Ref.current.has(stageIndex)) {
        warned30Ref.current.add(stageIndex);
        eventsRef.current.onStageWarning30?.(stage);
      }

      if (stageRemaining <= 10 && stageRemaining > 2 && !warned10Ref.current.has(stageIndex)) {
        warned10Ref.current.add(stageIndex);
        eventsRef.current.onStageWarning10?.(stage);
      }
    };

    syncClock();
    const intervalId = window.setInterval(syncClock, 250);
    window.addEventListener('visibilitychange', syncClock);
    window.addEventListener('focus', syncClock);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('visibilitychange', syncClock);
      window.removeEventListener('focus', syncClock);
    };
  }, [status]);

  const setMode = useCallback((nextMode: PresentationMode) => {
    setModeState(nextMode);
  }, []);

  const startSession = useCallback(
    (selectedMode: PresentationMode) => {
      const now = Date.now();
      startedAtRef.current = now;
      pausedElapsedRef.current = 0;
      announcedStageRef.current = 0;
      warned30Ref.current.clear();
      warned10Ref.current.clear();
      completedEmittedRef.current = false;

      setModeState(selectedMode);
      setOutcomeState(null);
      setElapsedMs(0);
      setStatus('running');

      savePersistedSession({
        status: 'running',
        mode: selectedMode,
        startedAtMs: now,
        pausedElapsedMs: 0,
        outcome: null,
      });

      eventsRef.current.onStageEnter?.(EMOTIVE_STAGES[0], true);
    },
    []
  );

  const pauseSession = useCallback(() => {
    if (status !== 'running') return;
    const currentElapsed = Math.min(TOTAL_MS, Math.max(0, Date.now() - startedAtRef.current));
    pausedElapsedRef.current = currentElapsed;
    setElapsedMs(currentElapsed);
    setStatus('paused');
  }, [status]);

  const resumeSession = useCallback(() => {
    if (status !== 'paused') return;
    const newStart = Date.now() - pausedElapsedRef.current;
    startedAtRef.current = newStart;
    setStatus('running');
  }, [status]);

  const restartSession = useCallback(
    (targetMode?: PresentationMode) => {
      const activeMode = targetMode ?? mode;
      const now = Date.now();
      startedAtRef.current = now;
      pausedElapsedRef.current = 0;
      announcedStageRef.current = 0;
      warned30Ref.current.clear();
      warned10Ref.current.clear();
      completedEmittedRef.current = false;

      setModeState(activeMode);
      setOutcomeState(null);
      setElapsedMs(0);
      setStatus('running');

      savePersistedSession({
        status: 'running',
        mode: activeMode,
        startedAtMs: now,
        pausedElapsedMs: 0,
        outcome: null,
      });

      eventsRef.current.onStageEnter?.(EMOTIVE_STAGES[0], true);
    },
    [mode]
  );

  const returnToWelcome = useCallback(() => {
    startedAtRef.current = 0;
    pausedElapsedRef.current = 0;
    announcedStageRef.current = -1;
    warned30Ref.current.clear();
    warned10Ref.current.clear();
    completedEmittedRef.current = false;

    setOutcomeState(null);
    setElapsedMs(0);
    setStatus('welcome');

    savePersistedSession({
      status: 'welcome',
      mode,
      startedAtMs: 0,
      pausedElapsedMs: 0,
      outcome: null,
    });
  }, [mode]);

  const setOutcome = useCallback((value: CompletionOutcome) => {
    setOutcomeState(value);
  }, []);

  const elapsedSeconds = Math.floor(elapsedMs / 1000);
  const remainingSeconds = Math.max(0, TOTAL_SESSION_SECONDS - elapsedSeconds);
  const stageInfo = getStageForElapsed(elapsedSeconds);

  return {
    status,
    mode,
    outcome,
    elapsedMs,
    elapsedSeconds,
    remainingSeconds,
    progressRatio: Math.min(1, Math.max(0, elapsedMs / TOTAL_MS)),
    stageInfo,
    setMode,
    startSession,
    pauseSession,
    resumeSession,
    restartSession,
    returnToWelcome,
    setOutcome,
  };
}

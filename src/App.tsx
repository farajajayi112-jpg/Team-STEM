/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { EmotiveStage, PresentationMode } from './data/emotiveStages';
import { useEmotiveTimer } from './hooks/useEmotiveTimer';
import { useVoiceCoach } from './hooks/useVoiceCoach';
import { WelcomeView } from './components/WelcomeView';
import { ActiveSessionView } from './components/ActiveSessionView';
import { CompletionView } from './components/CompletionView';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const voice = useVoiceCoach();
  const [transitionNotice, setTransitionNotice] = useState<string | null>(null);
  const noticeTimeoutRef = useRef<number | null>(null);
  const modeRef = useRef<PresentationMode>('voice');

  const showNotice = useCallback((message: string) => {
    setTransitionNotice(message);
    if (noticeTimeoutRef.current) {
      window.clearTimeout(noticeTimeoutRef.current);
    }
    noticeTimeoutRef.current = window.setTimeout(() => {
      setTransitionNotice(null);
    }, 4500);
  }, []);

  const speakIfVoiceMode = useCallback(
    (text: string, chime?: 'start' | 'warning' | 'complete') => {
      if (modeRef.current === 'voice') {
        voice.speak(text, { chime });
      } else if (chime) {
        voice.playChime(chime);
      }
    },
    [voice]
  );

  const timer = useEmotiveTimer({
    onStageEnter: (stage: EmotiveStage, isInitialStart: boolean) => {
      if (isInitialStart) {
        showNotice(`Session started · Stage 1: ${stage.shortTitle}`);
      }
      speakIfVoiceMode(`${stage.voiceScript.intro} ${stage.voiceScript.guidance}`, 'start');
    },
    onStageWarning30: (stage: EmotiveStage) => {
      if (modeRef.current === 'voice') {
        voice.speak(stage.voiceScript.warning30s);
      }
    },
    onStageWarning10: (stage: EmotiveStage) => {
      showNotice(`10 seconds remaining in ${stage.shortTitle}`);
      speakIfVoiceMode(stage.voiceScript.warning10s, 'warning');
    },
    onStageComplete: (completedStage: EmotiveStage, nextStage: EmotiveStage) => {
      showNotice(
        `Stage ${completedStage.stageNumber} complete · Advancing to Stage ${nextStage.stageNumber}: ${nextStage.shortTitle}`
      );
      speakIfVoiceMode(
        `${completedStage.voiceScript.complete} ${nextStage.voiceScript.guidance}`,
        'start'
      );
    },
    onSessionComplete: () => {
      showNotice('15-Minute E-Motive Session Complete');
      speakIfVoiceMode('Your 15-minute E-Motive session is complete.', 'complete');
    },
  });

  modeRef.current = timer.mode;

  useEffect(() => {
    return () => {
      if (noticeTimeoutRef.current) {
        window.clearTimeout(noticeTimeoutRef.current);
      }
    };
  }, []);

  const handleStart = () => {
    voice.unlockAudio();
    timer.startSession(timer.mode);
  };

  const handleSwitchMode = (nextMode: PresentationMode) => {
    timer.setMode(nextMode);
    if (nextMode === 'voice') {
      voice.unlockAudio();
      const s = timer.stageInfo.stage;
      voice.speak(`${s.voiceScript.intro} ${s.voiceScript.guidance}`, { chime: 'start' });
    } else {
      voice.stopSpeech();
    }
  };

  const handlePause = () => {
    timer.pauseSession();
    voice.stopSpeech();
  };

  const handleResume = () => {
    voice.unlockAudio();
    timer.resumeSession();
    if (timer.mode === 'voice') {
      const s = timer.stageInfo.stage;
      voice.speak(`Resuming Stage ${s.stageNumber}: ${s.title}. ${s.voiceScript.guidance}`);
    }
  };

  const handleRestart = () => {
    voice.unlockAudio();
    timer.restartSession(timer.mode);
  };

  const handleExitToWelcome = () => {
    voice.stopSpeech();
    timer.returnToWelcome();
  };

  const handleReplayStage = () => {
    voice.unlockAudio();
    const s = timer.stageInfo.stage;
    voice.speak(`${s.voiceScript.intro} ${s.voiceScript.guidance}`, { chime: 'start' });
  };

  return (
    <>
      {timer.status === 'welcome' && (
        <WelcomeView
          selectedMode={timer.mode}
          onSelectMode={timer.setMode}
          onStart={handleStart}
        />
      )}

      {(timer.status === 'running' || timer.status === 'paused') && (
        <ActiveSessionView
          mode={timer.mode}
          isPaused={timer.status === 'paused'}
          remainingSeconds={timer.remainingSeconds}
          elapsedSeconds={timer.elapsedSeconds}
          progressRatio={timer.progressRatio}
          currentStage={timer.stageInfo.stage}
          stageIndex={timer.stageInfo.stageIndex}
          stageElapsed={timer.stageInfo.stageElapsed}
          stageRemaining={timer.stageInfo.stageRemaining}
          transitionNotice={transitionNotice}
          voice={{
            supported: voice.supported,
            muted: voice.muted,
            speechPaused: voice.speechPaused,
            rate: voice.rate,
            isSpeaking: voice.isSpeaking,
            audioUnlocked: voice.audioUnlocked,
            liveCaption: voice.liveCaption,
            voiceName: voice.voiceName,
            onUnlockAudio: voice.unlockAudio,
            onToggleMute: voice.toggleMute,
            onToggleSpeechPause: voice.toggleSpeechPause,
            onSetRate: voice.setRate,
            onReplayStage: handleReplayStage,
          }}
          onSwitchMode={handleSwitchMode}
          onPause={handlePause}
          onResume={handleResume}
          onRestart={handleRestart}
          onExitToWelcome={handleExitToWelcome}
        />
      )}

      {timer.status === 'completed' && (
        <CompletionView
          outcome={timer.outcome}
          onSelectOutcome={timer.setOutcome}
          onRestart={handleRestart}
          onReturnHome={handleExitToWelcome}
        />
      )}

      <OfflineIndicator />
    </>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';

export type VoiceRate = 0.85 | 1.0 | 1.15;

export interface VoiceCoachState {
  supported: boolean;
  muted: boolean;
  speechPaused: boolean;
  rate: VoiceRate;
  isSpeaking: boolean;
  audioUnlocked: boolean;
  liveCaption: string;
  voiceName: string;
}

function pickPreferredVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  const preferredNames = [
    'samantha',
    'karen',
    'daniel',
    'moira',
    'serena',
    'google us english',
    'google uk english female',
    'aria',
    'jenny',
    'ava',
    'allison',
  ];

  for (const name of preferredNames) {
    const match = pool.find((v) => v.name.toLowerCase().includes(name));
    if (match) return match;
  }

  const natural = pool.find(
    (v) =>
      v.name.toLowerCase().includes('natural') ||
      v.name.toLowerCase().includes('enhanced') ||
      v.name.toLowerCase().includes('premium')
  );
  if (natural) return natural;

  return pool.find((v) => v.default) ?? pool[0] ?? null;
}

export function useVoiceCoach() {
  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const [muted, setMuted] = useState(false);
  const [speechPaused, setSpeechPaused] = useState(false);
  const [rate, setRateState] = useState<VoiceRate>(1.0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [liveCaption, setLiveCaption] = useState('');
  const [voiceName, setVoiceName] = useState('System Voice');

  const selectedVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(muted);
  const rateRef = useRef(rate);
  const speechPausedRef = useRef(speechPaused);

  mutedRef.current = muted;
  rateRef.current = rate;
  speechPausedRef.current = speechPaused;

  useEffect(() => {
    if (!supported) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const chosen = pickPreferredVoice(voices);
      if (chosen) {
        selectedVoiceRef.current = chosen;
        setVoiceName(chosen.name.replace(/Microsoft |Google |Apple /g, ''));
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [supported]);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const unlockAudio = useCallback(() => {
    setAudioUnlocked(true);
    const ctx = ensureAudioContext();
    if (ctx) {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        gain.gain.value = 0.0001;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.02);
      } catch {
        // Ignore audio unlock errors
      }
    }
  }, [ensureAudioContext]);

  const playChime = useCallback(
    (kind: 'start' | 'warning' | 'complete') => {
      if (mutedRef.current) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;
        const notes =
          kind === 'complete'
            ? [523.25, 659.25, 783.99]
            : kind === 'warning'
              ? [587.33, 493.88]
              : [440, 554.37];

        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.14);
          gain.gain.setValueAtTime(0.001, now + idx * 0.14);
          gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.14 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.14);
          osc.stop(now + idx * 0.14 + 0.36);
        });
      } catch {
        // Ignore Web Audio errors
      }
    },
    [ensureAudioContext]
  );

  const stopSpeech = useCallback(() => {
    if (supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    setIsSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text: string, options?: { interrupt?: boolean; chime?: 'start' | 'warning' | 'complete' }) => {
      setLiveCaption(text);

      if (options?.chime) {
        playChime(options.chime);
      }

      if (!supported || mutedRef.current || speechPausedRef.current) {
        return;
      }

      try {
        if (options?.interrupt !== false) {
          window.speechSynthesis.cancel();
        }

        // Split into clean sentences so mobile browsers and Chromium never truncate long utterances
        const sentences = text
          .match(/[^.!?]+[.!?]*/g)
          ?.map((s) => s.trim())
          .filter(Boolean) ?? [text];

        sentences.forEach((sentence, idx) => {
          const utterance = new SpeechSynthesisUtterance(sentence);
          if (selectedVoiceRef.current) {
            utterance.voice = selectedVoiceRef.current;
          }
          utterance.lang = selectedVoiceRef.current?.lang || 'en-US';
          utterance.rate = rateRef.current;
          utterance.pitch = 1.0;
          utterance.volume = 1.0;

          if (idx === 0) {
            utterance.onstart = () => setIsSpeaking(true);
          }
          if (idx === sentences.length - 1) {
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);
          }

          window.speechSynthesis.speak(utterance);
        });
      } catch {
        setIsSpeaking(false);
      }
    },
    [playChime, supported]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (next) {
        stopSpeech();
      }
      return next;
    });
  }, [stopSpeech]);

  const toggleSpeechPause = useCallback(() => {
    if (!supported) return;
    setSpeechPaused((prev) => {
      const next = !prev;
      try {
        if (next) {
          window.speechSynthesis.pause();
          setIsSpeaking(false);
        } else {
          window.speechSynthesis.resume();
        }
      } catch {
        // Fallback if browser doesn't implement pause/resume reliably
        if (next) window.speechSynthesis.cancel();
      }
      return next;
    });
  }, [supported]);

  const setRate = useCallback((nextRate: VoiceRate) => {
    setRateState(nextRate);
  }, []);

  useEffect(() => {
    return () => {
      if (supported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [supported]);

  return {
    supported,
    muted,
    speechPaused,
    rate,
    isSpeaking,
    audioUnlocked,
    liveCaption,
    voiceName,
    unlockAudio,
    speak,
    stopSpeech,
    playChime,
    toggleMute,
    toggleSpeechPause,
    setRate,
  };
}

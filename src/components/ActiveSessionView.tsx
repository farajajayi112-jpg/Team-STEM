import React, { useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  PlayCircle,
  BookOpen,
  RefreshCw,
  Check,
  AlertCircle,
  ChevronLeft,
} from 'lucide-react';
import {
  EMOTIVE_STAGES,
  EmotiveStage,
  PresentationMode,
  TOTAL_SESSION_SECONDS,
  formatTimeMMSS,
} from '../data/emotiveStages';
import { CountdownRing } from './CountdownRing';
import { StageAnimations } from './StageAnimations';
import { VoiceRate } from '../hooks/useVoiceCoach';

interface ActiveSessionViewProps {
  mode: PresentationMode;
  isPaused: boolean;
  remainingSeconds: number;
  elapsedSeconds: number;
  progressRatio: number;
  currentStage: EmotiveStage;
  stageIndex: number;
  stageElapsed: number;
  stageRemaining: number;
  transitionNotice: string | null;
  voice: {
    supported: boolean;
    muted: boolean;
    speechPaused: boolean;
    rate: VoiceRate;
    isSpeaking: boolean;
    audioUnlocked: boolean;
    liveCaption: string;
    voiceName: string;
    onUnlockAudio: () => void;
    onToggleMute: () => void;
    onToggleSpeechPause: () => void;
    onSetRate: (rate: VoiceRate) => void;
    onReplayStage: () => void;
  };
  onSwitchMode: (mode: PresentationMode) => void;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onExitToWelcome: () => void;
}

const MODE_TABS: Array<{
  id: PresentationMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'voice', label: 'Voice', icon: Volume2 },
  { id: 'animation', label: 'Animation', icon: PlayCircle },
  { id: 'reading', label: 'Reading', icon: BookOpen },
];

export const ActiveSessionView: React.FC<ActiveSessionViewProps> = ({
  mode,
  isPaused,
  remainingSeconds,
  elapsedSeconds,
  progressRatio,
  currentStage,
  stageIndex,
  stageElapsed,
  stageRemaining,
  transitionNotice,
  voice,
  onSwitchMode,
  onPause,
  onResume,
  onRestart,
  onExitToWelcome,
}) => {
  const [confirmAction, setConfirmAction] = useState<'restart' | 'exit' | null>(null);

  const stageProgressPct = Math.min(
    100,
    Math.round((stageElapsed / currentStage.durationSeconds) * 100)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#0B152E] pb-20 lg:pb-8">
      {/* Compact Sticky Top Bar (< 7% mobile height) */}
      <header className="sticky top-0 z-30 bg-[#09142B]/95 backdrop-blur-md text-white border-b border-white/10 pt-safe">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 h-13 sm:h-15">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setConfirmAction('exit')}
              aria-label="Return to welcome screen"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition shrink-0"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white truncate">
              E-Motive Procedure
            </span>
          </div>

          {/* Desktop Mode Switcher */}
          <div
            role="tablist"
            aria-label="Presentation mode"
            className="hidden md:flex items-center gap-1 rounded-xl bg-white/10 p-1"
          >
            {MODE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSwitchMode(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#09142B] shadow-sm'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-[11px] text-slate-300 leading-none">Total Remaining</p>
              <p className="font-mono-tabular text-sm font-bold text-cyan-300 mt-0.5">
                {formatTimeMMSS(remainingSeconds)}
              </p>
            </div>
            <button
              type="button"
              onClick={isPaused ? onResume : onPause}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/12 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {isPaused ? <Play className="h-3.5 w-3.5 text-cyan-300" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{isPaused ? 'Resume' : 'Pause'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Stage Transition Banner */}
      {transitionNotice && (
        <div
          role="status"
          aria-live="polite"
          className="bg-gradient-to-r from-[#6D5AE6] to-[#0891B2] text-white px-4 py-2.5 text-center text-xs sm:text-sm font-semibold shadow-sm"
        >
          {transitionNotice}
        </div>
      )}

      {/* Main Responsive Workspace */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-5 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Countdown Timer + Overall Progress + Stage Rail */}
          <aside className="lg:col-span-5 space-y-5">
            {/* Hero Countdown Card */}
            <section className="rounded-3xl bg-gradient-to-br from-[#09142B] via-[#102046] to-[#1A2B5B] p-6 text-white shadow-xl">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-4">
                <span className="font-medium">
                  Stage {currentStage.stageNumber} of {EMOTIVE_STAGES.length}
                </span>
                <span className="font-mono-tabular text-cyan-300">
                  {formatTimeMMSS(elapsedSeconds)} / {formatTimeMMSS(TOTAL_SESSION_SECONDS)}
                </span>
              </div>

              <CountdownRing
                remainingSeconds={remainingSeconds}
                stageRemainingSeconds={stageRemaining}
                stageDurationSeconds={currentStage.durationSeconds}
                progressRatio={progressRatio}
                stageLetter={currentStage.letter}
                stageNumber={currentStage.stageNumber}
                totalStages={EMOTIVE_STAGES.length}
                isPaused={isPaused}
              />

              {/* Overall 15-Minute Progress Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                  <span>Overall 15-Minute Progress</span>
                  <span className="font-mono-tabular font-semibold text-white">
                    {Math.round(progressRatio * 100)}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] transition-all duration-300"
                    style={{ width: `${Math.round(progressRatio * 100)}%` }}
                  />
                </div>
              </div>

              {/* Desktop Session Controls */}
              <div className="mt-6 hidden lg:grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={isPaused ? onResume : onPause}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7C5CFF] to-[#06B6D4] px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:brightness-110 active:scale-[0.98]"
                >
                  {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                  <span>{isPaused ? 'Resume Timer' : 'Pause Timer'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmAction('restart')}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15 active:scale-[0.98]"
                >
                  <RotateCcw className="h-4 w-4 text-cyan-300" />
                  <span>Restart</span>
                </button>
              </div>
            </section>

            {/* Mobile Mode Selector */}
            <div className="md:hidden">
              <div
                role="tablist"
                aria-label="Presentation mode"
                className="grid grid-cols-3 gap-1.5 rounded-2xl bg-white p-1.5 border border-slate-200 shadow-sm"
              >
                {MODE_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => onSwitchMode(tab.id)}
                      className={`min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#09142B] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#0B152E]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 7-Stage Progress Rail (Desktop + Tablet visible, compact on mobile) */}
            <section className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-sm font-bold text-[#0B152E]">
                  Procedure Stages
                </h2>
                <span className="text-xs text-slate-500 font-mono-tabular">
                  {stageIndex + 1} / {EMOTIVE_STAGES.length}
                </span>
              </div>

              <ol className="space-y-2">
                {EMOTIVE_STAGES.map((stage, idx) => {
                  const isDone = idx < stageIndex;
                  const isCurrent = idx === stageIndex;
                  return (
                    <li
                      key={stage.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-sm transition ${
                        isCurrent
                          ? 'bg-[#09142B] text-white font-semibold'
                          : isDone
                            ? 'bg-slate-50 text-slate-500'
                            : 'bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                            isCurrent
                              ? 'bg-cyan-400 text-[#09142B]'
                              : isDone
                                ? 'bg-cyan-100 text-cyan-800'
                                : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {isDone ? <Check className="h-4 w-4" /> : stage.letter}
                        </span>
                        <span className="truncate">{stage.shortTitle}</span>
                      </div>

                      <span
                        className={`text-xs font-mono-tabular shrink-0 ${
                          isCurrent ? 'text-cyan-300' : 'text-slate-400'
                        }`}
                      >
                        {isCurrent
                          ? formatTimeMMSS(stageRemaining)
                          : isDone
                            ? 'Done'
                            : formatTimeMMSS(stage.durationSeconds)}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>
          </aside>

          {/* Right Column: Active Presentation Mode Content */}
          <section
            key={currentStage.id}
            className="lg:col-span-7 space-y-5 animate-stage-enter"
            aria-live="polite"
          >
            {/* Stage Header Card */}
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                <span>
                  Stage {currentStage.stageNumber} of {EMOTIVE_STAGES.length} · Component{' '}
                  {currentStage.letter}
                </span>
                <span className="font-mono-tabular text-[#6D5AE6] font-semibold">
                  {formatTimeMMSS(stageRemaining)} remaining in stage
                </span>
              </div>

              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B152E] [text-wrap:balance]">
                {currentStage.title}
              </h1>

              {/* Stage Progress Bar */}
              <div className="mt-4 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#06B6D4] transition-all duration-300"
                  style={{ width: `${stageProgressPct}%` }}
                />
              </div>

              {/* MODE 1: VOICE CONTROLS & SPOKEN CAPTIONS */}
              {mode === 'voice' && (
                <div className="mt-6 rounded-2xl bg-[#09142B] text-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                        Voice Guidance · {voice.voiceName}
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        {!voice.supported
                          ? 'Speech synthesis is unavailable on this browser; visual captions and audio chimes are active.'
                          : voice.muted
                            ? 'Voice audio is muted. Visual captions remain active.'
                            : voice.speechPaused
                              ? 'Voice playback paused.'
                              : voice.isSpeaking
                                ? 'Speaking current clinical instruction...'
                                : 'Listening for next timed cue.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={voice.onReplayStage}
                      className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-bold text-[#09142B] transition hover:bg-cyan-300 active:scale-[0.98] whitespace-nowrap shrink-0"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Replay Stage</span>
                    </button>
                  </div>

                  {!voice.audioUnlocked && voice.supported && (
                    <button
                      type="button"
                      onClick={() => {
                        voice.onUnlockAudio();
                        voice.onReplayStage();
                      }}
                      className="mt-4 w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#06B6D4] px-4 py-2.5 text-sm font-bold text-white shadow-md"
                    >
                      Tap to Enable Spoken Audio on This Device
                    </button>
                  )}

                  {/* Spoken Transcript Banner */}
                  <div className="mt-4 rounded-xl bg-white/10 border border-white/10 p-4 text-sm text-slate-100 leading-relaxed">
                    {voice.liveCaption || currentStage.voiceScript.guidance}
                  </div>

                  {/* Voice Controls Row */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={voice.onToggleMute}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15 transition"
                      >
                        {voice.muted ? (
                          <>
                            <VolumeX className="h-4 w-4 text-rose-300" />
                            <span>Unmute</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4 text-cyan-300" />
                            <span>Mute</span>
                          </>
                        )}
                      </button>

                      {voice.supported && (
                        <button
                          type="button"
                          onClick={voice.onToggleSpeechPause}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15 transition"
                        >
                          {voice.speechPaused ? (
                            <>
                              <Play className="h-4 w-4 text-cyan-300" />
                              <span>Resume Voice</span>
                            </>
                          ) : (
                            <>
                              <Pause className="h-4 w-4" />
                              <span>Pause Voice</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {/* Speech Rate Selector */}
                    <div className="flex items-center gap-1 rounded-xl bg-white/10 p-1">
                      {([0.85, 1.0, 1.15] as VoiceRate[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => voice.onSetRate(r)}
                          className={`min-h-[36px] px-2.5 rounded-lg text-xs font-mono-tabular font-semibold transition ${
                            voice.rate === r
                              ? 'bg-white text-[#09142B]'
                              : 'text-slate-200 hover:text-white'
                          }`}
                        >
                          {r === 1 ? '1.0x' : `${r}x`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* MODE 2: ANIMATION VISUAL STAGE */}
              {mode === 'animation' && (
                <div className="mt-6">
                  <StageAnimations
                    stage={currentStage}
                    stageElapsed={stageElapsed}
                    isPaused={isPaused}
                  />
                </div>
              )}

              {/* MODE 3 & UNIVERSAL: CLINICAL INSTRUCTIONS */}
              <div className={mode === 'reading' ? 'mt-6' : 'mt-6 pt-6 border-t border-slate-100'}>
                <p
                  className={`${
                    mode === 'reading' ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                  } text-slate-700 leading-relaxed`}
                >
                  {currentStage.summary}
                </p>

                {/* Clinical Threshold Callout (Hairline border, no thick left bar) */}
                <div className="mt-5 rounded-2xl bg-[#F4F7FB] border border-slate-200 p-4 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-[#6D5AE6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6D5AE6]">
                      Clinical Action Threshold
                    </p>
                    <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#0B152E] leading-relaxed">
                      {currentStage.clinicalThreshold}
                    </p>
                  </div>
                </div>

                {/* Ordered Action Steps */}
                <h2 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                  Step-by-Step Instructions
                </h2>
                <ol className="mt-3 space-y-3">
                  {currentStage.instructions.map((step, index) => (
                    <li
                      key={step}
                      className={`flex items-start gap-3.5 rounded-2xl border border-slate-200/80 p-4 ${
                        mode === 'reading' ? 'bg-white shadow-xs' : 'bg-[#FAFBFD]'
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#09142B] text-xs font-bold text-white font-mono-tabular">
                        {index + 1}
                      </span>
                      <span
                        className={`${
                          mode === 'reading' ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[15px]'
                        } text-[#0B152E] leading-relaxed`}
                      >
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Bottom Ergonomic Thumb Zone Bar (< 8% height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2 pb-safe">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <button
            type="button"
            onClick={isPaused ? onResume : onPause}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#09142B] px-4 py-2 text-sm font-bold text-white active:scale-[0.98]"
          >
            {isPaused ? <Play className="h-4 w-4 text-cyan-300" /> : <Pause className="h-4 w-4" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmAction('restart')}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4F7FB] border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0B152E] active:scale-[0.98]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* Confirmation Sheet to Prevent Accidental Timer Interruption */}
      {confirmAction && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#060D1E]/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-action-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-[#0B152E] shadow-2xl">
            <h3 id="confirm-action-title" className="font-display text-lg font-bold">
              {confirmAction === 'restart'
                ? 'Restart 15-Minute Session?'
                : 'Leave Active Session?'}
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {confirmAction === 'restart'
                ? 'This will reset the 15-minute timer back to Stage 1 (Early Detection).'
                : 'Returning to the welcome screen will end your current 15-minute countdown.'}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="flex-1 min-h-[44px] rounded-xl bg-[#F4F7FB] border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#0B152E] hover:bg-slate-200/70"
              >
                Continue Session
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = confirmAction;
                  setConfirmAction(null);
                  if (action === 'restart') {
                    onRestart();
                  } else {
                    onExitToWelcome();
                  }
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-[#09142B] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#142652]"
              >
                {confirmAction === 'restart' ? 'Yes, Restart' : 'Yes, Exit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

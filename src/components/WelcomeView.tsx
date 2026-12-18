import React from 'react';
import { Volume2, PlayCircle, BookOpen, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { EMOTIVE_STAGES, PresentationMode, formatTimeMMSS } from '../data/emotiveStages';
import { PWAInstallButton } from './PWAInstallButton';

interface WelcomeViewProps {
  selectedMode: PresentationMode;
  onSelectMode: (mode: PresentationMode) => void;
  onStart: () => void;
}

const MODE_OPTIONS: Array<{
  id: PresentationMode;
  number: string;
  title: string;
  subtitle: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'voice',
    number: '1',
    title: 'Voice Experience',
    subtitle: 'Spoken step-by-step guidance',
    detail:
      'Clear voice announcements for stage transitions, clinical steps, and countdown reminders with mute and speed controls.',
    icon: Volume2,
  },
  {
    id: 'animation',
    number: '2',
    title: 'Animation Experience',
    subtitle: 'Visual stage-by-stage motion',
    detail:
      'Smooth, purposeful visual animations illustrating each E-Motive stage alongside a live 15-minute countdown.',
    icon: PlayCircle,
  },
  {
    id: 'reading',
    number: '3',
    title: 'Reading Experience',
    subtitle: 'Focused on-screen instructions',
    detail:
      'Clean, high-contrast typography highlighting the current stage, clinical thresholds, and remaining time automatically.',
    icon: BookOpen,
  },
];

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  selectedMode,
  onSelectMode,
  onStart,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#0B152E]">
      {/* Top Bar Contract: Single-row 3-zone header */}
      <header className="sticky top-0 z-30 bg-[#09142B]/95 backdrop-blur-md text-white border-b border-white/10 pt-safe">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 h-14 sm:h-16">
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            E-Motive Guide
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#modes" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Modes
            </a>
            <a href="#stages" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Stages
            </a>
            <a href="#reliability" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Timing
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <PWAInstallButton variant="header" />
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#06B6D4] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Start Session</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1">
        {/* Hero Band */}
        <section className="bg-gradient-to-b from-[#09142B] via-[#0F1F44] to-[#162756] text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs sm:text-sm font-semibold tracking-wider text-cyan-300 uppercase">
                  15-Minute Guided Clinical Protocol · 7 Automatic Stages
                </p>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                  E-MOTIVE PROCEDURE
                </h1>

                <div className="mt-5 space-y-3.5 text-[15px] sm:text-base leading-relaxed text-slate-200 max-w-2xl">
                  <p>
                    Welcome! You are about to begin a guided 15-minute E-Motive procedure.
                  </p>
                  <p>
                    Choose how you would like to experience your session. You can listen to spoken
                    instructions, follow animated guidance or read the instructions directly on your
                    screen.
                  </p>
                  <p>
                    Once you are ready, press the START button and the application will guide you
                    through the procedure, one stage at a time.
                  </p>
                  <p>
                    Your session will run automatically, with clear instructions and a countdown to
                    help you follow each step.
                  </p>
                </div>
              </div>

              {/* Quick Summary Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-cyan-200">Total Session Duration</p>
                      <p className="mt-1 font-mono-tabular text-3xl sm:text-4xl font-bold text-white">
                        15:00
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                      <Clock className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-white/10 space-y-2.5 text-sm text-slate-200">
                    <div className="flex items-center justify-between">
                      <span>Protocol Bundle</span>
                      <span className="font-semibold text-white">E · M · O · T · IV · E · E</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Stage Transitions</span>
                      <span className="font-semibold text-white">Automatic</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Account Required</span>
                      <span className="font-semibold text-cyan-300">Immediate Access</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onStart}
                    className="mt-6 w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#7C5CFF] to-[#06B6D4] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 active:scale-[0.98]"
                  >
                    <span>START 15-MINUTE SESSION</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mode Selection Section */}
        <section id="modes" className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B152E]">
                Choose Your Presentation Experience
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                All three modes follow the exact same 15-minute E-Motive stages and timing. You can
                also switch modes anytime during your session.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {MODE_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = selectedMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectMode(option.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-3xl p-6 transition-all duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    isSelected
                      ? 'bg-[#09142B] text-white shadow-xl shadow-[#09142B]/15 ring-2 ring-[#7C5CFF]'
                      : 'bg-white text-[#0B152E] border border-slate-200/90 hover:border-[#7C5CFF]/50 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#7C5CFF] to-[#06B6D4] text-white'
                          : 'bg-[#F0F4FA] text-[#09142B] group-hover:bg-[#E5ECFA]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-cyan-300' : 'text-slate-500'
                      }`}
                    >
                      {isSelected ? 'Selected' : `Option ${option.number}`}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight">
                    {option.number}. {option.title}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      isSelected ? 'text-cyan-200' : 'text-[#6D5AE6]'
                    }`}
                  >
                    {option.subtitle}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {option.detail}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Prominent Primary CTA */}
          <div className="mt-8 flex flex-col items-center text-center">
            <button
              type="button"
              onClick={onStart}
              className="w-full sm:w-auto min-w-[280px] min-h-[56px] inline-flex items-center justify-center gap-3 rounded-2xl bg-[#09142B] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-xl shadow-[#09142B]/20 transition hover:bg-[#142652] active:scale-[0.98]"
            >
              <span>START 15-MINUTE SESSION</span>
              <ArrowRight className="h-5 w-5 text-cyan-300" />
            </button>
            <p className="mt-3 text-xs text-slate-500">
              Selected experience:{' '}
              <strong className="text-[#0B152E]">
                {MODE_OPTIONS.find((m) => m.id === selectedMode)?.title}
              </strong>{' '}
              · Starts automatically at Stage 1
            </p>
          </div>
        </section>

        {/* Procedure Overview */}
        <section id="stages" className="border-t border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
            <div className="max-w-2xl mb-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B152E]">
                7-Stage E-Motive Timeline
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                Every stage advances automatically over the 15-minute (900-second) window so you
                can stay focused on clinical care.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EMOTIVE_STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="rounded-2xl bg-[#F4F7FB] border border-slate-200/70 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono-tabular">
                      <span>
                        Stage {stage.stageNumber} · {stage.letter}
                      </span>
                      <span>{formatTimeMMSS(stage.durationSeconds)}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-[#0B152E]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {stage.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/80 text-xs text-slate-500 font-mono-tabular">
                    Window: {formatTimeMMSS(stage.startSecond)} – {formatTimeMMSS(stage.endSecond)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reliability Footer Strip */}
        <section id="reliability" className="mx-auto max-w-6xl px-4 sm:px-6 py-8 pb-safe">
          <div className="rounded-2xl bg-[#09142B] text-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Offline-Ready &amp; Timestamp-Accurate Timer
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
                  Recovers accurately after screen lock, background switching, or accidental page
                  refresh.
                </p>
              </div>
            </div>
            <PWAInstallButton variant="banner" />
          </div>
        </section>
      </main>
    </div>
  );
};

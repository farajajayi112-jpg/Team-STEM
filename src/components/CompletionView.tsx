import React, { useState } from 'react';
import { CheckCircle2, HeartHandshake, RotateCcw, Home, PhoneCall } from 'lucide-react';
import { CompletionOutcome } from '../hooks/useEmotiveTimer';
import {
  EscalationIntakePanel,
  clearSavedEscalationIntake,
} from './EscalationIntakePanel';
import { EmergencyCallModal } from './EmergencyCallModal';

interface CompletionViewProps {
  outcome: CompletionOutcome;
  onSelectOutcome: (outcome: 'yes' | 'no') => void;
  onRestart: () => void;
  onReturnHome: () => void;
}

export const CompletionView: React.FC<CompletionViewProps> = ({
  outcome,
  onSelectOutcome,
  onRestart,
  onReturnHome,
}) => {
  const [showEmergencyPopup, setShowEmergencyPopup] = useState(false);

  const handleSelectNo = () => {
    onSelectOutcome('no');
    setShowEmergencyPopup(true);
  };

  const handleRestart = () => {
    setShowEmergencyPopup(false);
    clearSavedEscalationIntake();
    onRestart();
  };

  const handleReturnHome = () => {
    setShowEmergencyPopup(false);
    clearSavedEscalationIntake();
    onReturnHome();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#09142B] via-[#0F1F44] to-[#17234B] text-white">
      <header className="border-b border-white/10 pt-safe">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 sm:px-6 h-14 sm:h-16">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
            E-Motive Guide
          </span>
          <span className="text-xs font-mono-tabular text-cyan-300">15:00 Complete</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12 pb-safe">
        <div
          className={`w-full rounded-3xl bg-white text-[#0B152E] p-6 sm:p-10 shadow-2xl animate-stage-enter ${
            outcome === 'no' ? 'max-w-4xl' : 'max-w-2xl'
          }`}
        >
          {outcome === null ? (
            <>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C5CFF] to-[#06B6D4] text-white shadow-md">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <h1 className="mt-5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B152E] [text-wrap:balance]">
                Your 15-Minute E-Motive Session Is Complete!
              </h1>

              <div className="mt-4 space-y-3 text-base text-slate-600 leading-relaxed">
                <p>
                  Congratulations on completing your E-Motive session! You have successfully gone
                  through all the stages of the procedure.
                </p>
                <p>
                  Now that your session has come to an end, we would like to know how your
                  experience went.
                </p>
                <p className="font-semibold text-[#0B152E]">
                  Did you successfully complete the E-Motive procedure and are you satisfied with
                  your session?
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3.5">
                <button
                  type="button"
                  onClick={() => onSelectOutcome('yes')}
                  className="w-full min-h-[56px] flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#09142B] to-[#1D3268] px-6 py-4 text-left sm:text-center text-base font-bold text-white shadow-lg shadow-[#09142B]/15 transition hover:brightness-110 active:scale-[0.98]"
                >
                  <CheckCircle2 className="h-5 w-5 text-cyan-300 shrink-0" />
                  <span>YES – I Successfully Completed the Procedure.</span>
                </button>

                <button
                  type="button"
                  onClick={handleSelectNo}
                  className="w-full min-h-[56px] flex items-center justify-center gap-3 rounded-2xl bg-[#F4F7FB] border-2 border-slate-200 px-6 py-4 text-left sm:text-center text-base font-bold text-[#0B152E] transition hover:border-[#7C5CFF] hover:bg-[#EDF1FA] active:scale-[0.98]"
                >
                  <HeartHandshake className="h-5 w-5 text-[#6D5AE6] shrink-0" />
                  <span>NO – I Did Not Complete the Procedure.</span>
                </button>
              </div>
            </>
          ) : outcome === 'yes' ? (
            <div className="animate-stage-enter">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 border border-cyan-200 text-cyan-700">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <h1 className="mt-5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B152E]">
                Session Completed Successfully
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                Excellent! You have successfully completed your E-Motive session. Thank you for
                taking part. Your session is now complete.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#09142B] px-5 py-3 text-sm sm:text-base font-bold text-white transition hover:bg-[#142652] active:scale-[0.98]"
                >
                  <RotateCcw className="h-4 w-4 text-cyan-300" />
                  <span>Restart 15-Minute Procedure</span>
                </button>
                <button
                  type="button"
                  onClick={handleReturnHome}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F4F7FB] border border-slate-200 px-5 py-3 text-sm sm:text-base font-semibold text-[#0B152E] transition hover:bg-slate-200/70 active:scale-[0.98]"
                >
                  <Home className="h-4 w-4" />
                  <span>Return to Welcome</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="animate-stage-enter">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 border border-violet-200 text-[#6D5AE6]">
                  <HeartHandshake className="h-9 w-9" />
                </div>

                <button
                  type="button"
                  onClick={() => setShowEmergencyPopup(true)}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-rose-600/20 transition hover:bg-rose-700 active:scale-[0.98]"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Emergency (911 / 112 / 727)</span>
                </button>
              </div>

              <h1 className="mt-5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B152E]">
                Thank You for Participating
              </h1>

              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                That&apos;s absolutely fine. Thank you for participating. You can take another
                opportunity to go through the E-Motive procedure whenever you are ready.
              </p>

              <EscalationIntakePanel />

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7C5CFF] to-[#06B6D4] px-5 py-3 text-sm sm:text-base font-bold text-white shadow-md transition hover:brightness-110 active:scale-[0.98]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Start Another Session</span>
                </button>
                <button
                  type="button"
                  onClick={handleReturnHome}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F4F7FB] border border-slate-200 px-5 py-3 text-sm sm:text-base font-semibold text-[#0B152E] transition hover:bg-slate-200/70 active:scale-[0.98]"
                >
                  <Home className="h-4 w-4" />
                  <span>Return to Welcome</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <EmergencyCallModal
        open={showEmergencyPopup}
        onClose={() => setShowEmergencyPopup(false)}
      />
    </div>
  );
};

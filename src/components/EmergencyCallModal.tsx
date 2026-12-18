import React, { useEffect, useState } from 'react';
import { PhoneCall, AlertTriangle, X } from 'lucide-react';

interface EmergencyCallModalProps {
  open: boolean;
  onClose: () => void;
}

const EMERGENCY_NUMBERS = [
  { number: '911', region: 'US / Canada / Universal' },
  { number: '112', region: 'International / Europe / GSM' },
  { number: '727', region: 'Local / Rapid Response' },
  { number: '999', region: 'UK / Commonwealth' },
];

export const EmergencyCallModal: React.FC<EmergencyCallModalProps> = ({ open, onClose }) => {
  const [customNumber, setCustomNumber] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const cleanCustom = customNumber.replace(/[^0-9+*#]/g, '');

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#060D1E]/80 backdrop-blur-sm p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="emergency-popup-title"
      aria-describedby="emergency-popup-desc"
    >
      <div className="w-full max-w-md rounded-3xl bg-white text-[#0B152E] p-6 sm:p-7 shadow-2xl border-2 border-rose-500 animate-stage-enter">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-md">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Urgent Escalation Alert
              </p>
              <h2
                id="emergency-popup-title"
                className="font-display text-xl font-extrabold tracking-tight text-[#0B152E]"
              >
                Call Emergency Services Now
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close emergency call popup"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p
          id="emergency-popup-desc"
          className="mt-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
        >
          If the E-Motive procedure did not stop the bleeding or the patient remains unstable,
          call your local emergency number immediately (such as{' '}
          <strong className="text-[#0B152E]">911, 112, 727, 999</strong>, or your hospital
          emergency dispatch) and arrange urgent transport.
        </p>

        {/* One-Tap Dial Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          {EMERGENCY_NUMBERS.map((item) => (
            <a
              key={item.number}
              href={`tel:${item.number}`}
              className="min-h-[56px] flex items-center gap-3 rounded-2xl bg-rose-600 px-4 py-3 text-white shadow-md shadow-rose-600/20 transition hover:bg-rose-700 active:scale-[0.98]"
            >
              <PhoneCall className="h-5 w-5 shrink-0" />
              <div className="min-w-0">
                <div className="font-mono-tabular text-lg font-extrabold leading-none">
                  {item.number}
                </div>
                <div className="mt-1 text-[11px] text-rose-100 truncate">{item.region}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Custom Local / Hospital Number */}
        <div className="mt-4 rounded-2xl bg-[#F4F7FB] border border-slate-200 p-3.5">
          <label
            htmlFor="custom-emergency-number"
            className="block text-xs font-semibold text-slate-600 mb-2"
          >
            Other Local or Hospital Emergency Number
          </label>
          <div className="flex items-center gap-2">
            <input
              id="custom-emergency-number"
              type="tel"
              inputMode="tel"
              placeholder="Enter local emergency number"
              value={customNumber}
              onChange={(e) => setCustomNumber(e.target.value)}
              className="flex-1 min-h-[44px] rounded-xl bg-white border border-slate-300 px-3 py-2 text-sm font-mono-tabular text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            {cleanCustom ? (
              <a
                href={`tel:${cleanCustom}`}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#09142B] px-4 py-2 text-xs font-bold text-white hover:bg-[#142652] whitespace-nowrap shrink-0"
              >
                <PhoneCall className="h-3.5 w-3.5 text-cyan-300" />
                <span>Call</span>
              </a>
            ) : (
              <span className="min-h-[44px] inline-flex items-center rounded-xl bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0">
                Call
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[48px] rounded-2xl bg-[#09142B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#142652] active:scale-[0.98]"
        >
          Continue to Clinical Handoff Checklist
        </button>
      </div>
    </div>
  );
};

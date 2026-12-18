import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  Copy,
  Check,
  HeartPulse,
  Droplets,
  Ambulance,
  FileText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const INTAKE_STORAGE_KEY = 'emotive_no_escalation_intake_v1';

export interface EscalationIntakeData {
  weeksPregnant: string;
  carryingMultiples: 'no' | 'twins' | 'triplets_plus' | 'unknown' | '';
  bleedingStarted: string;
  bleedingAmountPads: string;
  bleedingPain: 'painful' | 'painless' | 'unknown' | '';
  contractionsStarted: string;
  waterBroke: 'yes' | 'no' | 'unknown' | '';
  waterBrokeTime: string;
  babyLastMoved: string;
  previousCSections: 'none' | '1' | '2_plus' | 'unknown' | '';
  placentaIssues: 'yes' | 'no' | 'unknown' | '';
  highBloodPressure: 'yes' | 'no' | 'unknown' | '';
  allergies: string;
  bloodGroup: string;
  checkVitalsDone: boolean;
  vitalsBp: string;
  vitalsPulse: string;
  vitalsSpo2: string;
  checkUltrasoundFhrDone: boolean;
  abdominalStatus: 'soft' | 'hard_tender' | 'not_checked' | '';
  testTypeCrossmatchOrdered: boolean;
  testBloodCountClottingOrdered: boolean;
  antenatalRecordsReady: boolean;
}

const DEFAULT_DATA: EscalationIntakeData = {
  weeksPregnant: '',
  carryingMultiples: '',
  bleedingStarted: '',
  bleedingAmountPads: '',
  bleedingPain: '',
  contractionsStarted: '',
  waterBroke: '',
  waterBrokeTime: '',
  babyLastMoved: '',
  previousCSections: '',
  placentaIssues: '',
  highBloodPressure: '',
  allergies: '',
  bloodGroup: '',
  checkVitalsDone: false,
  vitalsBp: '',
  vitalsPulse: '',
  vitalsSpo2: '',
  checkUltrasoundFhrDone: false,
  abdominalStatus: '',
  testTypeCrossmatchOrdered: false,
  testBloodCountClottingOrdered: false,
  antenatalRecordsReady: false,
};

function loadSavedIntake(): EscalationIntakeData {
  try {
    const raw = localStorage.getItem(INTAKE_STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    return { ...DEFAULT_DATA, ...(JSON.parse(raw) as Partial<EscalationIntakeData>) };
  } catch {
    return DEFAULT_DATA;
  }
}

export function clearSavedEscalationIntake() {
  try {
    localStorage.removeItem(INTAKE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

const TRANSPORT_STEPS = [
  'Do NOT delay hospital transfer to search for documents; bring her antenatal card or records only if immediately nearby.',
  'Maintain two large-bore IV lines if established and continue isotonic crystalloid resuscitation (Ringer’s Lactate or Normal Saline) as clinically indicated.',
  'Position the patient safely (left lateral tilt if still pregnant to preserve blood flow; keep flat with legs slightly elevated if shock signs appear).',
  'Keep the mother warm with dry blankets and administer supplemental oxygen if available and SpO2 is low.',
  'Avoid any digital vaginal or internal examination before ultrasound confirms placenta location (especially if placenta previa is possible).',
  'Continuously count soaked pads or cloths, monitor pulse and blood pressure every 5–15 minutes, and call ahead to alert the receiving hospital blood bank and obstetric team.',
];

const COMMON_BLEEDING_CAUSES = [
  {
    name: 'Uterine Atony',
    detail: 'Failure of the uterus to contract firmly after birth — the most common cause of postpartum haemorrhage.',
  },
  {
    name: 'Placenta Previa',
    detail: 'Placenta partially or completely covering the cervix; typically presents with painless bright-red bleeding. Never perform an internal exam before ultrasound.',
  },
  {
    name: 'Placental Abruption',
    detail: 'Premature separation of the placenta from the uterine wall; often causes painful bleeding with a hard, tender abdomen and fetal distress.',
  },
  {
    name: 'Genital Tract Trauma or Lacerations',
    detail: 'Tears of the cervix, vagina, or perineum causing persistent bleeding even when the uterus feels firm.',
  },
  {
    name: 'Retained Placental Tissue or Clots',
    detail: 'Incomplete placental delivery preventing full uterine contraction.',
  },
  {
    name: 'Uterine Rupture or Coagulopathy',
    detail: 'Risk elevated with previous C-sections, severe hypertension/preeclampsia, or clotting disorders.',
  },
];

export const EscalationIntakePanel: React.FC = () => {
  const [data, setData] = useState<EscalationIntakeData>(loadSavedIntake);
  const [copied, setCopied] = useState(false);
  const [openGuide, setOpenGuide] = useState<'transport' | 'causes' | null>('transport');

  useEffect(() => {
    try {
      localStorage.setItem(INTAKE_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  }, [data]);

  const update = <K extends keyof EscalationIntakeData>(
    key: K,
    value: EscalationIntakeData[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const buildSummaryText = () => {
    const lines = [
      'E-MOTIVE ESCALATION & OBSTETRIC HANDOFF SUMMARY',
      `Gestation: ${data.weeksPregnant ? `${data.weeksPregnant} weeks` : 'Not specified'} · Multiples: ${data.carryingMultiples || 'Not specified'}`,
      `Bleeding: Started ${data.bleedingStarted || 'Not specified'} · Amount (pads/cloths): ${data.bleedingAmountPads || 'Not specified'} · Pain: ${data.bleedingPain || 'Not specified'}`,
      `Labor Status: Contractions started ${data.contractionsStarted || 'Not specified'} · Water broke: ${data.waterBroke || 'Not specified'}${data.waterBrokeTime ? ` (${data.waterBrokeTime})` : ''} · Baby last moved: ${data.babyLastMoved || 'Not specified'}`,
      `Risks & Blood Type: Prev C-sections: ${data.previousCSections || 'Not specified'} · Placenta issues: ${data.placentaIssues || 'Not specified'} · High BP: ${data.highBloodPressure || 'Not specified'} · Allergies: ${data.allergies || 'None stated'} · Blood Group: ${data.bloodGroup || 'Unknown'}`,
      `Immediate Hospital Checks: Vitals checked (${data.checkVitalsDone ? 'Yes' : 'Pending'}${data.vitalsBp ? `, BP ${data.vitalsBp}` : ''}${data.vitalsPulse ? `, HR ${data.vitalsPulse}` : ''}${data.vitalsSpo2 ? `, SpO2 ${data.vitalsSpo2}%` : ''}) · Ultrasound & FHR before internal exam (${data.checkUltrasoundFhrDone ? 'Done' : 'Pending'}) · Abdomen: ${data.abdominalStatus || 'Not checked'}`,
      `Urgent Blood Tests: Type & Crossmatch (${data.testTypeCrossmatchOrdered ? 'Ordered' : 'Pending'}) · CBC & Clotting (${data.testBloodCountClottingOrdered ? 'Ordered' : 'Pending'}) · Antenatal card ready (${data.antenatalRecordsReady ? 'Yes' : 'No / Do not delay'})`,
    ];
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const segmentedBtn = (active: boolean) =>
    `min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition border ${
      active
        ? 'bg-[#09142B] text-white border-[#09142B] shadow-xs'
        : 'bg-[#F4F7FB] text-[#0B152E] border-slate-200 hover:border-[#7C5CFF]'
    }`;

  return (
    <div className="mt-8 space-y-6 text-left">
      {/* Section Header */}
      <div className="rounded-2xl bg-[#09142B] text-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Clinical Escalation &amp; Handoff Intake
            </p>
            <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
              Urgent Obstetric Assessment &amp; Hospital Preparation
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Record available clinical details below to prepare immediate hospital checks, urgent
              blood tests, and transport handoff.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopySummary}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-[#09142B] hover:bg-cyan-300 transition shrink-0"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied Summary' : 'Copy Handoff'}</span>
          </button>
        </div>
      </div>

      {/* 1. Pregnancy & Multiples */}
      <section className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-5 space-y-4">
        <h3 className="font-display text-base font-bold text-[#0B152E]">
          1. Pregnancy Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="weeks-pregnant"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Weeks Pregnant
            </label>
            <input
              id="weeks-pregnant"
              type="number"
              min={1}
              max={45}
              inputMode="numeric"
              placeholder="e.g. 38"
              value={data.weeksPregnant}
              onChange={(e) => update('weeksPregnant', e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Carrying Multiples (Twins)?
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'no', label: 'No' },
                { id: 'twins', label: 'Twins' },
                { id: 'triplets_plus', label: '3+' },
                { id: 'unknown', label: 'Unknown' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={data.carryingMultiples === opt.id}
                  onClick={() =>
                    update(
                      'carryingMultiples',
                      opt.id as EscalationIntakeData['carryingMultiples']
                    )
                  }
                  className={segmentedBtn(data.carryingMultiples === opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bleeding Details */}
      <section className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Droplets className="h-4 w-4 text-[#6D5AE6]" />
          <h3 className="font-display text-base font-bold text-[#0B152E]">
            Bleeding Details
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="bleeding-started"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              When Bleeding Started
            </label>
            <input
              id="bleeding-started"
              type="text"
              placeholder="e.g. 20 mins ago / 14:15"
              value={data.bleedingStarted}
              onChange={(e) => update('bleedingStarted', e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
            />
          </div>

          <div>
            <label
              htmlFor="bleeding-pads"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              How Much Blood (Soaked Pads / Cloths)
            </label>
            <input
              id="bleeding-pads"
              type="text"
              placeholder="e.g. 3 soaked pads / ~600 mL"
              value={data.bleedingAmountPads}
              onChange={(e) => update('bleedingAmountPads', e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
            />
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Is the Bleeding Painful or Painless?
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'painful', label: 'Painful' },
              { id: 'painless', label: 'Painless' },
              { id: 'unknown', label: 'Unsure' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={data.bleedingPain === opt.id}
                onClick={() =>
                  update('bleedingPain', opt.id as EscalationIntakeData['bleedingPain'])
                }
                className={segmentedBtn(data.bleedingPain === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Labor Status */}
      <section className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-5 space-y-4">
        <h3 className="font-display text-base font-bold text-[#0B152E]">Labor Status</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contractions-started"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              When Contractions Started
            </label>
            <input
              id="contractions-started"
              type="text"
              placeholder="e.g. 08:30 / None"
              value={data.contractionsStarted}
              onChange={(e) => update('contractionsStarted', e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
            />
          </div>

          <div>
            <label
              htmlFor="baby-last-moved"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              When the Baby Last Moved
            </label>
            <input
              id="baby-last-moved"
              type="text"
              placeholder="e.g. 1 hour ago / Already delivered"
              value={data.babyLastMoved}
              onChange={(e) => update('babyLastMoved', e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Did Her Water Break?
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'yes', label: 'Yes' },
                { id: 'no', label: 'No' },
                { id: 'unknown', label: 'Unknown' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={data.waterBroke === opt.id}
                  onClick={() =>
                    update('waterBroke', opt.id as EscalationIntakeData['waterBroke'])
                  }
                  className={segmentedBtn(data.waterBroke === opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {data.waterBroke === 'yes' && (
            <div>
              <label
                htmlFor="water-broke-time"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                Time Water Broke (Optional)
              </label>
              <input
                id="water-broke-time"
                type="text"
                placeholder="e.g. 11:00"
                value={data.waterBrokeTime}
                onChange={(e) => update('waterBrokeTime', e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
              />
            </div>
          )}
        </div>
      </section>

      {/* Risks & Blood Type */}
      <section className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-5 space-y-4">
        <h3 className="font-display text-base font-bold text-[#0B152E]">
          Risks &amp; Blood Type
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Previous C-Sections
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'none', label: 'None' },
                { id: '1', label: '1' },
                { id: '2_plus', label: '2+' },
                { id: 'unknown', label: 'Unsure' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={data.previousCSections === opt.id}
                  onClick={() =>
                    update(
                      'previousCSections',
                      opt.id as EscalationIntakeData['previousCSections']
                    )
                  }
                  className={segmentedBtn(data.previousCSections === opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Known Placenta Issues (Previa)
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'yes', label: 'Yes' },
                { id: 'no', label: 'No' },
                { id: 'unknown', label: 'Unsure' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={data.placentaIssues === opt.id}
                  onClick={() =>
                    update('placentaIssues', opt.id as EscalationIntakeData['placentaIssues'])
                  }
                  className={segmentedBtn(data.placentaIssues === opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              High Blood Pressure
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'yes', label: 'Yes' },
                { id: 'no', label: 'No' },
                { id: 'unknown', label: 'Unsure' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={data.highBloodPressure === opt.id}
                  onClick={() =>
                    update(
                      'highBloodPressure',
                      opt.id as EscalationIntakeData['highBloodPressure']
                    )
                  }
                  className={segmentedBtn(data.highBloodPressure === opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="patient-allergies"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Allergies
            </label>
            <input
              id="patient-allergies"
              type="text"
              placeholder="e.g. Penicillin / None known"
              value={data.allergies}
              onChange={(e) => update('allergies', e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
            />
          </div>

          <div>
            <label
              htmlFor="blood-group"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Known Blood Group
            </label>
            <select
              id="blood-group"
              value={data.bloodGroup}
              onChange={(e) => update('bloodGroup', e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-[#0B152E] focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]"
            >
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* 2. Immediate Hospital Checks */}
      <section className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <HeartPulse className="h-4 w-4 text-[#0891B2]" />
          <h3 className="font-display text-base font-bold text-[#0B152E]">
            2. Immediate Hospital Checks
          </h3>
        </div>

        {/* Vital Signs */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={data.checkVitalsDone}
              onChange={(e) => update('checkVitalsDone', e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-slate-300 text-[#09142B] focus:ring-[#7C5CFF]"
            />
            <div>
              <span className="text-sm font-bold text-[#0B152E]">
                Vital signs: Blood pressure, pulse, and oxygen levels (to spot shock)
              </span>
            </div>
          </label>

          <div className="grid grid-cols-3 gap-2.5">
            <input
              type="text"
              aria-label="Blood pressure"
              placeholder="BP (e.g. 90/60)"
              value={data.vitalsBp}
              onChange={(e) => update('vitalsBp', e.target.value)}
              className="min-h-[42px] rounded-xl bg-[#F4F7FB] border border-slate-200 px-3 py-1.5 text-xs sm:text-sm font-mono-tabular text-[#0B152E]"
            />
            <input
              type="text"
              aria-label="Pulse rate"
              placeholder="Pulse (bpm)"
              value={data.vitalsPulse}
              onChange={(e) => update('vitalsPulse', e.target.value)}
              className="min-h-[42px] rounded-xl bg-[#F4F7FB] border border-slate-200 px-3 py-1.5 text-xs sm:text-sm font-mono-tabular text-[#0B152E]"
            />
            <input
              type="text"
              aria-label="Oxygen level SpO2"
              placeholder="SpO2 (%)"
              value={data.vitalsSpo2}
              onChange={(e) => update('vitalsSpo2', e.target.value)}
              className="min-h-[42px] rounded-xl bg-[#F4F7FB] border border-slate-200 px-3 py-1.5 text-xs sm:text-sm font-mono-tabular text-[#0B152E]"
            />
          </div>
        </div>

        {/* Ultrasound & Fetal Heart Rate */}
        <label className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4 cursor-pointer">
          <input
            type="checkbox"
            checked={data.checkUltrasoundFhrDone}
            onChange={(e) => update('checkUltrasoundFhrDone', e.target.checked)}
            className="mt-0.5 h-5 w-5 rounded border-slate-300 text-[#09142B] focus:ring-[#7C5CFF]"
          />
          <div>
            <span className="text-sm font-bold text-[#0B152E]">
              Ultrasound &amp; Fetal Heart Rate
            </span>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              Checking the baby&apos;s heartbeat and placenta location{' '}
              <strong className="text-[#0B152E]">before any internal exam</strong>.
            </p>
          </div>
        </label>

        {/* Abdominal Check */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2.5">
          <p className="text-sm font-bold text-[#0B152E]">
            Abdominal check: Feeling if the belly is soft or hard/tender
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'soft', label: 'Soft' },
              { id: 'hard_tender', label: 'Hard / Tender' },
              { id: 'not_checked', label: 'Pending' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={data.abdominalStatus === opt.id}
                onClick={() =>
                  update(
                    'abdominalStatus',
                    opt.id as EscalationIntakeData['abdominalStatus']
                  )
                }
                className={segmentedBtn(data.abdominalStatus === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Urgent Blood Tests */}
      <section className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-4 w-4 text-[#6D5AE6]" />
          <h3 className="font-display text-base font-bold text-[#0B152E]">
            3. Urgent Blood Tests
          </h3>
        </div>

        <label className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4 cursor-pointer">
          <input
            type="checkbox"
            checked={data.testTypeCrossmatchOrdered}
            onChange={(e) => update('testTypeCrossmatchOrdered', e.target.checked)}
            className="mt-0.5 h-5 w-5 rounded border-slate-300 text-[#09142B] focus:ring-[#7C5CFF]"
          />
          <div>
            <span className="text-sm font-bold text-[#0B152E]">
              Blood type &amp; crossmatch
            </span>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              To prepare urgent blood transfusions.
            </p>
          </div>
        </label>

        <label className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4 cursor-pointer">
          <input
            type="checkbox"
            checked={data.testBloodCountClottingOrdered}
            onChange={(e) => update('testBloodCountClottingOrdered', e.target.checked)}
            className="mt-0.5 h-5 w-5 rounded border-slate-300 text-[#09142B] focus:ring-[#7C5CFF]"
          />
          <div>
            <span className="text-sm font-bold text-[#0B152E]">
              Blood count &amp; clotting tests
            </span>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              To check blood loss and clotting ability.
            </p>
          </div>
        </label>

        <div className="rounded-xl bg-[#EEF4FB] border border-cyan-200/80 p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-[#0891B2] shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#0B152E]">
              Bring her antenatal card/records if nearby, but do not delay going to the hospital.
            </p>
            <label className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={data.antenatalRecordsReady}
                onChange={(e) => update('antenatalRecordsReady', e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#09142B]"
              />
              <span>Antenatal card / records gathered</span>
            </label>
          </div>
        </div>
      </section>

      {/* Immediate Transport Steps & Common Causes Reference */}
      <section className="space-y-3">
        <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() =>
              setOpenGuide((prev) => (prev === 'transport' ? null : 'transport'))
            }
            aria-expanded={openGuide === 'transport'}
            className="w-full min-h-[52px] flex items-center justify-between gap-3 px-5 py-3.5 text-left hover:bg-slate-50 transition"
          >
            <span className="flex items-center gap-2.5 font-display text-sm sm:text-base font-bold text-[#0B152E]">
              <Ambulance className="h-4 w-4 text-[#0891B2] shrink-0" />
              <span>Immediate Steps to Take While Transporting Her to the Hospital</span>
            </span>
            {openGuide === 'transport' ? (
              <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
            )}
          </button>

          {openGuide === 'transport' && (
            <div className="px-5 pb-5 pt-1 border-t border-slate-100">
              <ol className="mt-3 space-y-2.5">
                {TRANSPORT_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#09142B] text-xs font-bold text-white font-mono-tabular">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setOpenGuide((prev) => (prev === 'causes' ? null : 'causes'))}
            aria-expanded={openGuide === 'causes'}
            className="w-full min-h-[52px] flex items-center justify-between gap-3 px-5 py-3.5 text-left hover:bg-slate-50 transition"
          >
            <span className="flex items-center gap-2.5 font-display text-sm sm:text-base font-bold text-[#0B152E]">
              <FileText className="h-4 w-4 text-[#6D5AE6] shrink-0" />
              <span>Common Causes of Heavy Bleeding During Labor</span>
            </span>
            {openGuide === 'causes' ? (
              <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
            )}
          </button>

          {openGuide === 'causes' && (
            <div className="px-5 pb-5 pt-1 border-t border-slate-100">
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMMON_BLEEDING_CAUSES.map((cause) => (
                  <li
                    key={cause.name}
                    className="rounded-xl bg-[#F4F7FB] border border-slate-200/80 p-3.5"
                  >
                    <p className="text-sm font-bold text-[#0B152E]">{cause.name}</p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cause.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

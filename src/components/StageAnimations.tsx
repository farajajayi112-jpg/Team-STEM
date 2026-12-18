import React from 'react';
import { EmotiveStage } from '../data/emotiveStages';

interface StageAnimationsProps {
  stage: EmotiveStage;
  stageElapsed: number;
  isPaused: boolean;
}

export const StageAnimations: React.FC<StageAnimationsProps> = ({
  stage,
  stageElapsed,
  isPaused,
}) => {
  const stageProgress = Math.min(1, Math.max(0, stageElapsed / stage.durationSeconds));

  const renderScene = () => {
    switch (stage.id) {
      case 'early-detection': {
        // Calibrated drape level rising toward 300mL / 500mL thresholds
        const fillPct = 35 + Math.round(stageProgress * 42);
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto" role="img" aria-label="Calibrated blood collection drape gauge and vital sign wave animation">
            <defs>
              <linearGradient id="drapeFluid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.95" />
              </linearGradient>
              <clipPath id="drapeClip">
                <path d="M88 32 H212 L188 182 C186 192 176 198 166 198 H134 C124 198 114 192 112 182 Z" />
              </clipPath>
            </defs>

            {/* Drape vessel outline */}
            <path
              d="M88 32 H212 L188 182 C186 192 176 198 166 198 H134 C124 198 114 192 112 182 Z"
              fill="#0E1D3F"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />

            {/* Animated fluid level */}
            <g clipPath="url(#drapeClip)">
              <rect
                x="80"
                y={200 - fillPct * 1.6}
                width="140"
                height="180"
                fill="url(#drapeFluid)"
                className="transition-all duration-500"
              />
              <path
                d={`M60 ${200 - fillPct * 1.6} Q 95 ${192 - fillPct * 1.6}, 130 ${200 - fillPct * 1.6} T 200 ${200 - fillPct * 1.6} T 270 ${200 - fillPct * 1.6} V 220 H 60 Z`}
                fill="#A78BFA"
                fillOpacity="0.45"
                className={isPaused ? '' : 'animate-wave-flow'}
              />
            </g>

            {/* Calibration markers */}
            <line x1="100" y1="142" x2="128" y2="142" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="224" y="146" fill="#CBD5E1" fontSize="11" fontFamily="JetBrains Mono, monospace">
              100 mL
            </text>

            <line x1="96" y1="104" x2="204" y2="104" stroke="#22D3EE" strokeWidth="2" strokeDasharray="4 4" />
            <text x="224" y="108" fill="#67E8F9" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              300 mL + Vitals
            </text>

            <line x1="91" y1="68" x2="209" y2="68" stroke="#F472B6" strokeWidth="2" strokeDasharray="5 3" />
            <text x="224" y="72" fill="#F9A8D4" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              500 mL Trigger
            </text>
          </svg>
        );
      }

      case 'massage': {
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto" role="img" aria-label="Rhythmic circular uterine massage animation">
            <defs>
              <radialGradient id="uterusGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#09142B" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="180" cy="112" r="88" fill="url(#uterusGlow)" />

            {/* Outer concentric contraction guides */}
            <circle cx="180" cy="112" r="68" fill="none" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="180" cy="112" r="50" fill="none" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="2" />

            {/* Animated uterine fundus compression */}
            <g className={isPaused ? '' : 'animate-massage'} style={{ transformOrigin: '180px 112px' }}>
              <ellipse cx="180" cy="112" rx="44" ry="38" fill="#6D28D9" fillOpacity="0.7" stroke="#C4B5FD" strokeWidth="2.5" />
              <circle cx="180" cy="112" r="18" fill="#22D3EE" fillOpacity="0.3" stroke="#67E8F9" strokeWidth="2" />
            </g>

            {/* Circular directional arrows */}
            <path
              d="M122 80 A 66 66 0 0 1 236 78"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <polygon points="239,82 238,70 228,77" fill="#22D3EE" />

            <path
              d="M238 144 A 66 66 0 0 1 124 146"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <polygon points="121,142 122,154 132,147" fill="#22D3EE" />

            <text x="180" y="204" textAnchor="middle" fill="#CBD5E1" fontSize="12" fontWeight="600">
              Firm Circular Fundal Compression · Min 60s
            </text>
          </svg>
        );
      }

      case 'oxytocic': {
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto" role="img" aria-label="Oxytocin 10 IU intravenous delivery animation">
            {/* IV Bag */}
            <rect x="74" y="24" width="64" height="92" rx="14" fill="#132347" stroke="#38BDF8" strokeWidth="2.5" />
            <rect x="82" y="48" width="48" height="60" rx="8" fill="#22D3EE" fillOpacity="0.25" />
            <text x="106" y="74" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              10 IU
            </text>
            <text x="106" y="90" textAnchor="middle" fill="#67E8F9" fontSize="10">
              Oxytocin
            </text>

            {/* Drip Chamber & falling drop */}
            <rect x="98" y="116" width="16" height="36" rx="6" fill="#0B152E" stroke="#67E8F9" strokeWidth="2" />
            <circle cx="106" cy="126" r="4" fill="#22D3EE" className={isPaused ? '' : 'animate-drip'} />

            {/* Tubing path to infusion line */}
            <path d="M106 152 V182 H242" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />

            {/* Dose confirmation card inside graphic */}
            <rect x="172" y="42" width="132" height="96" rx="16" fill="#15244A" stroke="#8B5CF6" strokeWidth="2" />
            <text x="190" y="70" fill="#C4B5FD" fontSize="11" fontWeight="600">
              FIRST-LINE DOSE
            </text>
            <text x="190" y="94" fill="#FFFFFF" fontSize="17" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              10 IU IV / IM
            </text>
            <text x="190" y="116" fill="#94A3B8" fontSize="11">
              + Maintenance Infusion
            </text>

            {/* Vascular target node */}
            <circle cx="256" cy="182" r="14" fill="#7C3AED" fillOpacity="0.4" stroke="#A78BFA" strokeWidth="2" />
            <circle cx="256" cy="182" r="5" fill="#22D3EE" />
          </svg>
        );
      }

      case 'tranexamic-acid': {
        const arcProgress = Math.round(stageProgress * 100);
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto" role="img" aria-label="Tranexamic Acid 1g slow infusion and clot stabilization animation">
            {/* Fibrin network background */}
            <g stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="2">
              <line x1="65" y1="60" x2="155" y2="150" />
              <line x1="155" y1="60" x2="65" y2="150" />
              <line x1="110" y1="45" x2="110" y2="165" />
              <line x1="55" y1="105" x2="165" y2="105" />
            </g>

            {/* Stabilized clot core */}
            <g className={isPaused ? '' : 'animate-float-slow'}>
              <circle cx="110" cy="105" r="36" fill="#6D28D9" fillOpacity="0.45" stroke="#A78BFA" strokeWidth="2.5" />
              <circle cx="110" cy="105" r="18" fill="#22D3EE" fillOpacity="0.3" stroke="#67E8F9" strokeWidth="2" />
              <text x="110" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                TXA
              </text>
            </g>

            {/* Slow infusion bar */}
            <rect x="190" y="54" width="128" height="106" rx="16" fill="#15244A" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="2" />
            <text x="206" y="80" fill="#67E8F9" fontSize="11" fontWeight="600">
              SLOW IV INFUSION
            </text>
            <text x="206" y="104" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              1 g / 10 min
            </text>
            <rect x="206" y="120" width="96" height="8" rx="4" fill="#0B152E" />
            <rect
              x="206"
              y="120"
              width={Math.max(12, Math.round(96 * (0.2 + stageProgress * 0.8)))}
              height="8"
              rx="4"
              fill="#22D3EE"
              className="transition-all duration-500"
            />
            <text x="206" y="144" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Clot shield active · {arcProgress}%
            </text>
          </svg>
        );
      }

      case 'iv-fluids': {
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto" role="img" aria-label="Dual intravenous fluid resuscitation lines animation">
            {/* Line 1 */}
            <rect x="64" y="24" width="54" height="76" rx="12" fill="#132347" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="91" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              Line 1
            </text>
            <text x="91" y="76" textAnchor="middle" fill="#67E8F9" fontSize="9">
              Ringer’s
            </text>
            <line x1="91" y1="100" x2="91" y2="178" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="91" cy="112" r="4" fill="#22D3EE" className={isPaused ? '' : 'animate-drip'} />

            {/* Line 2 */}
            <rect x="148" y="24" width="54" height="76" rx="12" fill="#132347" stroke="#A78BFA" strokeWidth="2.5" />
            <text x="175" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              Line 2
            </text>
            <text x="175" y="76" textAnchor="middle" fill="#C4B5FD" fontSize="9">
              Large-Bore
            </text>
            <line x1="175" y1="100" x2="175" y2="178" stroke="#A78BFA" strokeWidth="2.5" />
            <circle cx="175" cy="112" r="4" fill="#A78BFA" className={isPaused ? '' : 'animate-drip-delayed'} />

            {/* Converging hemodynamic monitor */}
            <path d="M91 178 H175 L212 150 H304" fill="none" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
            <rect x="218" y="42" width="98" height="84" rx="14" fill="#15244A" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="2" />
            <text x="230" y="68" fill="#67E8F9" fontSize="10" fontWeight="600">
              PERFUSION
            </text>
            <path
              d="M230 98 H246 L254 80 L264 110 L272 90 L280 98 H302"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      }

      case 'examination': {
        const activeQuad = Math.min(3, Math.floor(stageProgress * 4));
        const items = [
          { x: 46, y: 34, label: '1. Bladder', sub: 'Ensure Empty' },
          { x: 186, y: 34, label: '2. Clots', sub: 'Clear Cavity' },
          { x: 46, y: 120, label: '3. Placenta', sub: 'Verify Intact' },
          { x: 186, y: 120, label: '4. Tract', sub: 'Check Tears' },
        ];
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto" role="img" aria-label="Four-point systematic examination checklist animation">
            {items.map((item, idx) => {
              const isCurrent = idx === activeQuad;
              const isDone = idx < activeQuad;
              return (
                <g key={item.label}>
                  <rect
                    x={item.x}
                    y={item.y}
                    width="128"
                    height="72"
                    rx="14"
                    fill={isCurrent ? '#1E3A6E' : '#112042'}
                    stroke={isCurrent ? '#22D3EE' : isDone ? '#8B5CF6' : '#2A3F6E'}
                    strokeWidth={isCurrent ? '2.5' : '1.5'}
                  />
                  <circle
                    cx={item.x + 22}
                    cy={item.y + 26}
                    r="8"
                    fill={isDone ? '#8B5CF6' : isCurrent ? '#22D3EE' : '#1E2F5C'}
                  />
                  <text x={item.x + 38} y={item.y + 30} fill="#FFFFFF" fontSize="13" fontWeight="700">
                    {item.label}
                  </text>
                  <text x={item.x + 38} y={item.y + 50} fill="#94A3B8" fontSize="11">
                    {item.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        );
      }

      case 'escalation':
      default: {
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto" role="img" aria-label="15-minute re-assessment and escalation readiness animation">
            {/* Top Assessment Node */}
            <rect x="92" y="20" width="176" height="48" rx="14" fill="#162A56" stroke="#22D3EE" strokeWidth="2.5" />
            <text x="180" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
              15-Min Re-Assessment
            </text>

            {/* Branch Lines */}
            <path d="M140 68 V96 H84 V120" fill="none" stroke="#38BDF8" strokeWidth="2" />
            <path d="M220 68 V96 H276 V120" fill="none" stroke="#A78BFA" strokeWidth="2" />

            {/* Left Branch: Controlled */}
            <rect x="20" y="120" width="136" height="76" rx="14" fill="#112247" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="2" />
            <text x="88" y="148" textAnchor="middle" fill="#67E8F9" fontSize="12" fontWeight="700">
              Bleeding Controlled
            </text>
            <text x="88" y="170" textAnchor="middle" fill="#CBD5E1" fontSize="11">
              Monitor q15m
            </text>

            {/* Right Branch: Escalate */}
            <rect x="204" y="120" width="136" height="76" rx="14" fill="#2A1B4E" stroke="#A78BFA" strokeWidth="2.5" />
            <text x="272" y="148" textAnchor="middle" fill="#E9D5FF" fontSize="12" fontWeight="700">
              Persists / Unstable
            </text>
            <text x="272" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="11">
              Escalate Immediately
            </text>
          </svg>
        );
      }
    }
  };

  return (
    <div className="rounded-3xl bg-[#09142B] p-6 sm:p-8 text-white shadow-lg">
      <div className="flex items-center justify-between gap-4 mb-4">
        <span className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
          Visual Guidance · Stage {stage.stageNumber} ({stage.letter})
        </span>
        <span className="text-xs text-slate-300 font-mono-tabular">
          {Math.round(stageProgress * 100)}% stage progress
        </span>
      </div>

      <div className="flex items-center justify-center py-2">
        {renderScene()}
      </div>

      <p className="mt-4 text-center text-sm text-slate-200 leading-relaxed max-w-md mx-auto">
        {stage.animationCue}
      </p>
    </div>
  );
};

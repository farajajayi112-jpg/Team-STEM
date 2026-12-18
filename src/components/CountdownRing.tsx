import React from 'react';
import { formatTimeMMSS } from '../data/emotiveStages';

interface CountdownRingProps {
  remainingSeconds: number;
  stageRemainingSeconds: number;
  stageDurationSeconds: number;
  progressRatio: number;
  stageLetter: string;
  stageNumber: number;
  totalStages: number;
  isPaused: boolean;
}

export const CountdownRing: React.FC<CountdownRingProps> = ({
  remainingSeconds,
  stageRemainingSeconds,
  stageDurationSeconds,
  progressRatio,
  stageLetter,
  stageNumber,
  totalStages,
  isPaused,
}) => {
  const size = 216;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progressRatio);

  const stageProgress =
    stageDurationSeconds > 0
      ? Math.min(1, Math.max(0, 1 - stageRemainingSeconds / stageDurationSeconds))
      : 1;
  const innerRadius = radius - 16;
  const innerCirc = 2 * Math.PI * innerRadius;
  const innerOffset = innerCirc * (1 - stageProgress);

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sessionProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {/* Outer 15-minute track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#sessionProgressGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />

          {/* Inner current-stage track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={innerRadius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={4}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={innerRadius}
            fill="none"
            stroke="#67E8F9"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={innerCirc}
            strokeDashoffset={innerOffset}
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-[11px] font-semibold tracking-wider text-cyan-200 uppercase">
            {isPaused ? 'Paused' : `Stage ${stageNumber} of ${totalStages} · ${stageLetter}`}
          </span>
          <div
            className="mt-1 font-mono-tabular text-4xl sm:text-[42px] font-bold tracking-tight text-white leading-none"
            aria-label={`Session time remaining ${formatTimeMMSS(remainingSeconds)}`}
          >
            {formatTimeMMSS(remainingSeconds)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-300 font-mono-tabular">
            <span>Step timer:</span>
            <span className="font-semibold text-cyan-300">
              {formatTimeMMSS(stageRemainingSeconds)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

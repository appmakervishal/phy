interface CircularTimerProps {
  remainingSeconds: number;
  totalSeconds: number;
  isAutoForwardEnabled: boolean;
  isPaused: boolean;
  size?: number;
  strokeWidth?: number;
}

export function formatCountdown(seconds: number): string {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function CircularTimer({
  remainingSeconds,
  totalSeconds,
  isAutoForwardEnabled,
  isPaused,
  size = 64,
  strokeWidth = 5,
}: CircularTimerProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const safeTotal = Math.max(1, totalSeconds);
  const progress = Math.min(1, Math.max(0, remainingSeconds / safeTotal));
  const dashOffset = circumference * (1 - progress);
  const isWarning = isAutoForwardEnabled && remainingSeconds <= 30 && remainingSeconds > 0;

  const strokeColor = !isAutoForwardEnabled
    ? 'stroke-slate-300'
    : isPaused
      ? 'stroke-slate-400'
      : isWarning
        ? 'stroke-amber-600'
        : 'stroke-sky-600';

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0 select-none"
      style={{ width: size, height: size }}
      aria-label={
        isAutoForwardEnabled
          ? `Slide timer: ${formatCountdown(remainingSeconds)} remaining`
          : 'Auto-forward disabled'
      }
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-slate-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={isAutoForwardEnabled ? dashOffset : 0}
          className={`${strokeColor} transition-[stroke-dashoffset,stroke] duration-300 ease-out`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span
          className={`font-mono-tabular text-xs font-semibold ${
            isWarning ? 'text-amber-700' : 'text-slate-900'
          }`}
        >
          {isAutoForwardEnabled ? formatCountdown(remainingSeconds) : 'Manual'}
        </span>
      </div>
    </div>
  );
}

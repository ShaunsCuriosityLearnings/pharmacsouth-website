import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetIso: string;
}

interface TimeParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getRemainingParts(targetMs: number): TimeParts {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

const RollingDigit: React.FC<{ value: string }> = ({ value }) => {
  const numeric = Number(value);
  const index = Number.isNaN(numeric) ? 0 : numeric;

  return (
    <span
      className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-top [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
      aria-hidden="true"
    >
      <span
        className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{ transform: `translateY(-${index * 10}%)` }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="h-[1.15em] leading-[1.15em] text-center block">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
};

const ColonSeparator: React.FC = () => (
  <span className="flex flex-col items-center justify-center gap-1.5 pb-4 sm:pb-5 px-0.5" aria-hidden="true">
    <span className="w-[3px] h-[3px] rounded-[1px] bg-white/75" />
    <span className="w-[3px] h-[3px] rounded-[1px] bg-white/75" />
  </span>
);

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetIso }) => {
  const targetMs = new Date(targetIso).getTime();
  const [time, setTime] = useState<TimeParts>(() => getRemainingParts(targetMs));

  useEffect(() => {
    setTime(getRemainingParts(targetMs));
    const timer = setInterval(() => {
      setTime(getRemainingParts(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  const units: Array<{ label: string; value: string }> = [
    { label: 'DAYS', value: time.days },
    { label: 'HOURS', value: time.hours },
    { label: 'MINUTES', value: time.minutes },
    { label: 'SECONDS', value: time.seconds },
  ];

  return (
    <div
      className="inline-flex items-center gap-2 sm:gap-3 bg-[#061224]/55 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 shadow-lg"
      aria-label={`Countdown to Pharmac South 2027: ${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds`}
    >
      {units.map((unit, idx) => (
        <React.Fragment key={unit.label}>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-2xl sm:text-3xl lg:text-[2.25rem] font-medium text-white font-heading tabular-nums tracking-tight">
              {unit.value.split('').map((char, charIdx) => (
                <RollingDigit key={`${unit.label}-${charIdx}`} value={char} />
              ))}
            </div>
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300 mt-1">
              {unit.label}
            </span>
          </div>
          {idx < units.length - 1 && <ColonSeparator />}
        </React.Fragment>
      ))}
    </div>
  );
};

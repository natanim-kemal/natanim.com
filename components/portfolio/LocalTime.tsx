'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Addis_Ababa',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 1_000);
    return () => clearInterval(id);
  }, []);

  const hour = time ? Number(time.slice(0, 2)) : null;
  const isDay = hour !== null && hour >= 6 && hour < 18;

  return (
    <>
      {hour !== null &&
        (isDay ? (
          <Sun aria-hidden className="hidden size-3.5 shrink-0 sm:block" />
        ) : (
          <Moon aria-hidden className="hidden size-3.5 shrink-0 sm:block" />
        ))}
      <span className="whitespace-nowrap tabular-nums">
        {time ?? '--:--:--'} <span className="text-[10px] tracking-wide">EAT</span>
      </span>
    </>
  );
}

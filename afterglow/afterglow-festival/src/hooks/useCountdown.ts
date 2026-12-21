import { useEffect, useState } from 'react';

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isLive: boolean;
}

function pad(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function calculateCountdown(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diffMs = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diffMs <= 0) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      isLive: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    isLive: false,
  };
}

export function useCountdown(targetIso: string): CountdownParts {
  const [countdown, setCountdown] = useState<CountdownParts>(() => calculateCountdown(targetIso));

  useEffect(() => {
    setCountdown(calculateCountdown(targetIso));
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown(targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  return countdown;
}

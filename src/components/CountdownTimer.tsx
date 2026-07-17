'use client';

import { useEffect, useState } from 'react';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Fiestas Patrias: July 28th of the current year
    const getTarget = () => {
      const now = new Date();
      const year = now.getMonth() >= 6 && now.getDate() > 28 ? now.getFullYear() + 1 : now.getFullYear();
      return new Date(year, 6, 28, 0, 0, 0); // July 28
    };

    const calc = () => {
      const now = new Date().getTime();
      const target = getTarget().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2" role="timer" aria-label="Cuenta regresiva a Fiestas Patrias">
      <div className="countdown-box">
        <span className="countdown-number">{pad(timeLeft.days)}</span>
        <span className="countdown-label">DÍAS</span>
      </div>
      <span className="countdown-separator">|</span>
      <div className="countdown-box">
        <span className="countdown-number">{pad(timeLeft.hours)}</span>
        <span className="countdown-label">HORAS</span>
      </div>
      <span className="countdown-separator">|</span>
      <div className="countdown-box">
        <span className="countdown-number">{pad(timeLeft.minutes)}</span>
        <span className="countdown-label">MIN</span>
      </div>
      <span className="countdown-separator">|</span>
      <div className="countdown-box">
        <span className="countdown-number">{pad(timeLeft.seconds)}</span>
        <span className="countdown-label">SEG</span>
      </div>
    </div>
  );
}

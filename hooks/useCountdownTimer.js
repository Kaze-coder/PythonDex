import { useState, useEffect } from "react";

export default function useCountdownTimer(endDate) {
  function calculateTimeRemaining() {
    const end = new Date(endDate);
    end.setUTCHours(31, 0, 0, 0);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
    }
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  const [timeLeft, setTimeLeft] = useState(calculateTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  return timeLeft;
}

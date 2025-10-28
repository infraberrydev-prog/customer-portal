// hooks/useCountdownTimer.ts
import { useEffect, useState } from "react";

interface CountdownTimerProps {
  cooldownTime: number; // in seconds
}

export const useCountdownTimer = ({ cooldownTime }: CountdownTimerProps) => {
  const [isCooldown, setIsCooldown] = useState(false);
  const [timeLeft, setTimeLeft] = useState(cooldownTime);

  // This is the same code as the `runTimer` in `MNOtpFields` component
  const runTimer = () => {
    const storedCooldownEndTime = localStorage.getItem("cooldownEndTime");
    const now = Math.floor(Date.now() / 1000);
    if (!storedCooldownEndTime || parseInt(storedCooldownEndTime, 10) <= now) {
      const newEndTime = now + cooldownTime;
      localStorage.setItem("cooldownEndTime", newEndTime.toString());
      setIsCooldown(true);
    }
  };

  useEffect(() => {
    const storedCooldownEndTime = localStorage.getItem("cooldownEndTime");
    if (storedCooldownEndTime) {
      const cooldownEndTime = parseInt(storedCooldownEndTime, 10);
      const currentTime = Math.floor(Date.now() / 1000);
      const remainingTime = cooldownEndTime - currentTime;

      if (remainingTime > 0) {
        setIsCooldown(true);
        setTimeLeft(remainingTime);
      } else {
        localStorage.removeItem("cooldownEndTime");
      }
    }
  }, []);

  useEffect(() => {
    if (!isCooldown) return;

    const interval = setInterval(() => {
      const storedCooldownEndTime = localStorage.getItem("cooldownEndTime");
      if (!storedCooldownEndTime) return;

      const cooldownEndTime = parseInt(storedCooldownEndTime, 10);
      const currentTime = Math.floor(Date.now() / 1000);
      const remaining = cooldownEndTime - currentTime;

      if (remaining <= 0) {
        setIsCooldown(false);
        setTimeLeft(cooldownTime);
        localStorage.removeItem("cooldownEndTime");
        clearInterval(interval);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isCooldown, cooldownTime]);

  return {
    isCooldown,
    timeLeft,
    setIsCooldown,
    setTimeLeft,
    runTimer,
  };
};

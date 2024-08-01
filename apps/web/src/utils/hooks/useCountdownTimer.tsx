import { useEffect, useState } from "react";

interface iCountdownTimer {
  cooldownTime: number;
}

export const useCountdownTimer = ({ cooldownTime }: iCountdownTimer) => {
  const [isCooldown, setIsCooldown] = useState(false);
  const [timeLeft, setTimeLeft] = useState(cooldownTime);

  useEffect(() => {
    const storedCooldownEndTime = localStorage.getItem("cooldownEndTime");
    if (storedCooldownEndTime) {
      const cooldownEndTime = parseInt(storedCooldownEndTime, 10);
      const currentTime = Math.floor(Date.now() / 1000);
      if (cooldownEndTime > currentTime) {
        setIsCooldown(true);
        setTimeLeft(cooldownEndTime - currentTime);
      }
    }
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isCooldown) {
      timer = setInterval(() => {
        setTimeLeft((prevTime: number) => {
          if (prevTime <= 1) {
            clearInterval(timer);
            setIsCooldown(false);
            localStorage.removeItem("cooldownEndTime");
            return cooldownTime;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isCooldown]);
  return {
    isCooldown,
    timeLeft,
    setIsCooldown,
    setTimeLeft,
  };
};

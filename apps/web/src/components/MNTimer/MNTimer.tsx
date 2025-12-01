import { useEffect } from "react";

import { useCountdownTimer } from "utils/hooks/useCountdownTimer";
import { formatTime } from "utils/lib/common";

interface MNTimerProps {
  cooldownTime: number;
  preserveDisplayOnFinish?: boolean;
  hrFormat?: boolean;
  className?: string;
}

const MNTimer = ({
  cooldownTime,
  preserveDisplayOnFinish,
  hrFormat = true,
  className = "",
}: MNTimerProps) => {
  const { timeLeft, isCooldown, runTimer } = useCountdownTimer({
    cooldownTime,
  });

  useEffect(() => {
    runTimer();

    return () => localStorage.removeItem("cooldownEndTime");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const time = !isCooldown && preserveDisplayOnFinish ? 0 : timeLeft;

  return (
    <span className={`${className || ""}`}>{formatTime(time, hrFormat)}</span>
  );
};

export default MNTimer;

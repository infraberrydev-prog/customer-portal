import MNTimer from "components/MNTimer/MNTimer";

import "./TransactionTimer.scss";

interface TransactionTimerProps {
  cooldownTime: number;
}

const TransactionTimer = ({ cooldownTime }: TransactionTimerProps) => {
  return (
    <MNTimer
      cooldownTime={cooldownTime}
      preserveDisplayOnFinish
      className="shop__transaction-timer"
    />
  );
};

export default TransactionTimer;

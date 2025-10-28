import "./MNInputStepper.scss"
import { IonIcon } from "@ionic/react";
import { removeOutline, addOutline } from "ionicons/icons";
import { useBreakpoint } from "utils/global";

interface QuantitySelectorProps {
  value: number;
  onChange: (newValue: number) => void;
  min?: number;
  max?: number;
}

export const MNInputStepper: React.FC<QuantitySelectorProps> = ({
  value,
  onChange,
  min = 1,
  max = 99,
}) => {
  const breakpoint = useBreakpoint();

  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={`mn-input-stepper ${breakpoint}`}>
      <button
        type="button"
        className="quantity-btn minus"
        onClick={handleDecrement}
        disabled={value <= min}
      >
        <IonIcon src={removeOutline}/>
      </button>

      <span className="quantity-value">{value}</span>

      <button
        type="button"
        className="quantity-btn plus"
        onClick={handleIncrement}
        disabled={value >= max}
      >
        <IonIcon src={addOutline}/>
      </button>
    </div>
  );
};

export default MNInputStepper;
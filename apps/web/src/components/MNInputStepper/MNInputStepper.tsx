import "./MNInputStepper.scss"
import { useState, useEffect } from "react";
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
  max = 999,
}) => {
  const breakpoint = useBreakpoint();
  const [inputValue, setInputValue] = useState(value.toString());

  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    if (newVal === "") {
      setInputValue("");
      return;
    }
    const parsed = parseInt(newVal, 10);
    if (isNaN(parsed) || parsed < min) {
      setInputValue(min.toString());
      onChange(min);
      return;
    }
    if (parsed > max) {
      setInputValue(max.toString());
      onChange(max);
      return;
    }
    setInputValue(newVal);
    onChange(parsed);
  };

  const handleBlur = () => {
    const parsed = parseInt(inputValue, 10);
    if (isNaN(parsed) || parsed < min) {
      onChange(min);
      setInputValue(min.toString());
    } else if (parsed > max) {
      onChange(max);
      setInputValue(max.toString());
    }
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

      <input
        type="number"
        className="quantity-value"
        value={inputValue}
        onChange={handleInputChange}
        onBlur={handleBlur}
        min={min}
        max={max}
      />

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
import React, { useState, useRef, useEffect } from "react";
import "./CustomSelect.scss";
import { DropdownOption } from "react-day-picker";
import { IonIcon } from "@ionic/react";
import { chevronDown } from "ionicons/icons";

interface CustomSelectProps {
  options: DropdownOption[];
  value: string | number | readonly string[] | undefined;
  onChange: React.ChangeEventHandler<HTMLSelectElement> | undefined;
  placeholder?: string;
  mode: "month" | "year";
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  mode = "month",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedLabel = options.find((o) => o.value === value)?.label;

  const handleSelect = (option: DropdownOption) => {
    setIsOpen(false);

    if (onChange) {
      const event = {
        target: {
          value: option.value.toString(),
        },
      } as unknown as React.ChangeEvent<HTMLSelectElement>;

      onChange(event);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`custom-select-container ${mode}`}
      ref={containerRef}
      tabIndex={0}
      onClick={() => setIsOpen((prev) => !prev)}
    >
      {/* Hidden select for compatibility */}
      <select
        value={value}
        onChange={onChange}
        style={{ display: "none" }}
        aria-hidden="true"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <div className="custom-select-display">
        {selectedLabel || <span className="placeholder">{placeholder}</span>}
        <IonIcon icon={chevronDown} color="primary" />
      </div>

      {isOpen && (
        <div className={`custom-select-dropdown ${mode}`}>
          {options.map((option, index) => (
            <div
              key={option.value}
              className={`custom-select-option ${
                option.value === value ? "selected" : ""
              } ${highlightedIndex === index ? "highlighted" : ""}`}
              onMouseEnter={() => setHighlightedIndex(index)}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;

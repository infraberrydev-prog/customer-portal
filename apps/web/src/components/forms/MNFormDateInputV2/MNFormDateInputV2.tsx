import React, { useState, useRef, useEffect, Suspense } from "react";
import isEmpty from "lodash/isEmpty";
import { IonInput, IonLabel } from "@ionic/react";
import {
  Controller,
  useFormContext,
  RegisterOptions,
  useWatch,
} from "react-hook-form";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "react-day-picker/style.css";
import "./MNFormDateInputV2.scss";
import { DEFAULT_DATE_FORMAT } from "../../../utils/lib/validations";
import { useFormsStore } from "../../../stores/global/forms";
import CustomSelect from "./CustomSelect/CustomSelect";
import { useWindowSize } from "react-use";
import { DatePicker } from "assets/index";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { useBreakpoint } from "utils/global";

// Enable strict format parsing in dayjs
dayjs.extend(customParseFormat);

const DEFAULT_MIN_DATE = "01/01/1925";

const LazyDayPicker = React.lazy(() =>
  import("react-day-picker").then((module) => ({
    default: module.DayPicker,
  }))
);

const formatPartialDateInput = (input: string): string => {
  const numeric = input.replace(/\D/g, "");
  const day = numeric.slice(0, 2);
  const month = numeric.slice(2, 4);
  const year = numeric.slice(4, 8);

  let partial = "";
  if (day) partial += day;
  if (month) partial += (partial ? "-" : "") + month;
  if (year) partial += (partial ? "-" : "") + year;

  return partial;
};

export interface MNFormDateInputV2Props {
  name: string;
  className?: string;
  label?: string;
  disabled?: boolean;
  showRequiredMarker?: boolean;
  max?: Date;
  min?: Date;
  rules?: RegisterOptions;
  isFormComponent?: boolean;
  useCustomLabel?: boolean;
}

export const MNFormDateInputV2: React.FC<MNFormDateInputV2Props> = ({
  className,
  label,
  disabled,
  showRequiredMarker = false,
  max,
  min = new Date(DEFAULT_MIN_DATE),
  rules,
  name,
  isFormComponent = false,
  useCustomLabel = false,
}) => {
  const {
    control,
    formState: { errors },
    setError,
    clearErrors,
  } = useFormContext();
  const formLoading = useFormsStore((state) => state.formLoading);
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;
  const [typedValue, setTypedValue] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);
  const { isOona } = useSubdomainStore();
  const breakpoint = useBreakpoint();

  const [selectedDate, setSelectedDate] = useState<Date>();
  const [month, setMonth] = useState<Date>(new Date());

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const finalizeDate = (
    date: Date | null,
    onChange?: (val: Date | null) => void
  ) => {
    if (!date) {
      setSelectedDate(undefined);
      return;
    }

    setSelectedDate(date);
    setMonth(date);
    if (onChange) onChange(date);
    clearErrors(name);
    const finalStr = dayjs(date).format(DEFAULT_DATE_FORMAT).toUpperCase();
    setTypedValue(finalStr);
  };

  const parsePossibleDate = (value: string) => {
    let parsed = dayjs(value, "DD-MM-YYYY", true);
    if (parsed.isValid()) return parsed;
    parsed = dayjs(new Date(value));
    return parsed;
  };

  const validationRules: RegisterOptions = {
    ...rules,
    validate: (value) => {
      if (!value && isEmpty(value)) return;
      const parsed = parsePossibleDate(value);
      if (!parsed.isValid()) return "Invalid date format";

      const date = parsed.toDate();
      if (min && date < min)
        return `Date must be after ${dayjs(min).format(DEFAULT_DATE_FORMAT)}`;
      if (max && date > max)
        return `Date must be before ${dayjs(max).format(DEFAULT_DATE_FORMAT)}`;

      return true;
    },
  };

  const watchedValue = useWatch({ name });
  useEffect(() => {
    setTypedValue(
      watchedValue
        ? dayjs(watchedValue).format(DEFAULT_DATE_FORMAT).toUpperCase()
        : ""
    );
    setSelectedDate(watchedValue);
  }, [watchedValue]);

  return (
    <Controller
      name={name}
      control={control}
      rules={validationRules}
      render={({ field: { onChange } }) => {
        const handleBlur = () => {
          if (disabled) return;
          clearErrors(name);

          const parsed = parsePossibleDate(typedValue);
          if (!isEmpty(typedValue) && !parsed.isValid()) {
            setError(name, {
              type: "manual",
              message: `Invalid date input`,
            });
          } else {
            if (!isEmpty(typedValue)) {
              finalizeDate(parsed.toDate(), onChange);
            } else {
              onChange(null);
            }
          }
        };

        const handleCalendarSelect = (date?: Date) => {
          clearErrors(name);
          if (!date) return;
          finalizeDate(date, onChange);
          setDropdownOpen(false);
        };

        return (
          <div
            className={`mn-date-picker ${className || ""}`}
            ref={datePickerRef}
          >
            {label && (
              <IonLabel
                className={`${
                  useCustomLabel
                    ? "mn-form-date-input-v2-label"
                    : `mn-input-label ${isSmallDevice && "isSmallDevice"} ${
                        isOona && "isOona"
                      } ${breakpoint}`
                }`}
              >
                {label}
                {showRequiredMarker && <span className="required">*</span>}
              </IonLabel>
            )}

            <IonInput
              type="text"
              autoFocus={false}
              autocomplete="new-password"
              mode="md"
              maxlength={10}
              placeholder="DD-MMM-YYYY"
              readonly={isFormComponent && formLoading}
              className={`mn-form-v2-picker-input ${
                errors[name] ? "ion-invalid" : ""
              } ion-touched ${className ?? ""}`}
              value={typedValue}
              onIonInput={(e) => {
                if (disabled) return;
                const inputVal = (e.target.value || "") as string;
                clearErrors(name);
                setTypedValue(formatPartialDateInput(inputVal as string));
              }}
              onIonBlur={handleBlur}
              onFocus={() => {
                if (typedValue && !isEmpty(typedValue)) {
                  setTypedValue(dayjs(typedValue).format("DD-MM-YYYY"));
                }
              }}
              onKeyDown={(event: React.KeyboardEvent) => {
                if (event.key === "Backspace") {
                  event.preventDefault();
                  setTypedValue((prev) => {
                    const chars = prev.split("");
                    chars.pop();
                    return chars.join("");
                  });
                }
                if (event.key === " ") event.preventDefault();
              }}
              disabled={disabled}
              fill="outline"
              errorText={errors[name]?.message as string}
            >
              <div slot="label" className="mn-label-slot-container">
                <DatePicker
                  onClick={() => !disabled && setDropdownOpen(!dropdownOpen)}
                />
              </div>
            </IonInput>

            {dropdownOpen && (
              <div className="mn-v2-picker">
                <Suspense fallback={<></>}>
                  <LazyDayPicker
                    disabled={{
                      ...(min && { before: min }),
                      ...(max && { after: max }),
                    }}
                    components={{
                      YearsDropdown: ({ options, onChange, value }) => {
                        return (
                          <CustomSelect
                            options={options ? options : []}
                            value={value}
                            onChange={onChange}
                            mode="year"
                          />
                        );
                      },
                      MonthsDropdown: ({ options, onChange, value }) => {
                        return (
                          <CustomSelect
                            options={options ? options : []}
                            value={value}
                            onChange={onChange}
                            mode="month"
                          />
                        );
                      },
                    }}
                    captionLayout="dropdown"
                    selected={selectedDate}
                    month={month}
                    onMonthChange={setMonth}
                    mode="single"
                    startMonth={min}
                    endMonth={max}
                    onSelect={handleCalendarSelect}
                  />
                </Suspense>
              </div>
            )}
          </div>
        );
      }}
    />
  );
};

import React, { useState, useRef, useEffect } from "react";
import isEmpty from "lodash/isEmpty";
import { IonDatetime, IonIcon, IonInput, IonLabel } from "@ionic/react";
import { alertCircleOutline, calendarOutline } from "ionicons/icons";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";
import "./MNFormDateInput.scss";
import { useWindowSize } from "react-use";
import dayjs from "dayjs";
import { toIsoDateTime } from "../../../utils/lib/common";
import { useFormsStore } from "../../../stores/global/forms";
import { DEFAULT_DATE_FORMAT } from "../../../utils/lib/validations";

type OverriddentIonDatetimeProps = Omit<
  React.ComponentProps<typeof IonDatetime>,
  "className" | "onIonChange" | "value" | "presentation" | "min" | "max"
>;

export interface MNFormDateInputProps
  extends Partial<OverriddentIonDatetimeProps> {
  name: string;
  presentation: "date-time" | "date";
  dateFormat?: string;
  className?: string;
  rules?: RegisterOptions;
  label?: string;
  min?: string;
  max?: string;
  isFormComponent?: boolean;
  showRequiredMarker?: boolean;
  showOptionalMarker?: boolean;
  dropdownDirection?: "down" | "up";
}

export const MNFormDateInput = (props: MNFormDateInputProps) => {
  const {
    name,
    className,
    rules,
    label,
    presentation,
    dateFormat = "MM/DD/YYYY",
    disabled,
    min,
    max,
    isFormComponent,
    dropdownDirection,
    showRequiredMarker,
    showOptionalMarker,
    ...remainingProps
  } = props;

  const {
    control,
    formState: { errors },
    setError,
  } = useFormContext();
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [stateValue, setStateValue] = useState<null | string>(null);

  const datePickerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const hasErrors = !!errors && errors[name] && !isEmpty(errors[name]?.message);
  const formLoading = useFormsStore((state) => state.formLoading);

  // Close dropdown when clicking outside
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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [datePickerRef]);

  useEffect(() => {
    if (
      !stateValue &&
      isEmpty(stateValue) &&
      rules &&
      rules?.required &&
      dropdownOpen
    ) {
      setError(name, {
        type: "required",
        message: "This field is required.",
      });
    }
  }, [stateValue, dropdownOpen]);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        const dateValue = value || undefined;
        return (
          <div className="mn-input-cta" ref={datePickerRef}>
            <IonLabel
              className={`mn-input-label ${isSmallDevice && "isSmallDevice"}`}
            >
              {label}
              {rules !== undefined &&
              rules.required !== undefined &&
              showRequiredMarker ? (
                <span className="required">*</span>
              ) : showOptionalMarker ? (
                <span className="optional">(optional)</span>
              ) : (
                <></>
              )}
            </IonLabel>
            <IonInput
              readonly
              aria-labelledby={`${name}-label`}
              aria-invalid={hasErrors}
              aria-describedby={hasErrors ? `${name}-error` : undefined}
              id={name}
              type="text"
              mode="md"
              placeholder={dateFormat}
              className={`mn-form-input ion-no-margin ${
                hasErrors && "ion-invalid"
              } ${true && "ion-touched"} ${
                className !== undefined ? className : ""
              } 
              }`}
              value={
                dateValue === undefined
                  ? dateValue
                  : dayjs(dateValue).format(
                      presentation === "date-time"
                        ? `${dateFormat} hh:mmA`
                        : dateFormat
                    )
              }
              fill="outline"
              labelPlacement="stacked"
              errorText={
                hasErrors ? (errors[name]!.message as string) : "Date invalid"
              }
              onClick={() => {
                if (!disabled && (isFormComponent ? !formLoading : true)) {
                  setDropdownOpen(!dropdownOpen);
                }
                if (dateValue) {
                  setStateValue(dateValue);
                }
              }}
            >
              <div className="start-slots" slot="start">
                <IonIcon icon={calendarOutline} color={"medium"} />
                {hasErrors && (
                  <IonIcon icon={alertCircleOutline} color={"danger"} />
                )}
              </div>
            </IonInput>
            {dropdownOpen && (
              <div
                ref={dropdownRef}
                className={`mn-date-input-dropdown ${
                  dropdownDirection === "up" ? "open-up" : "open-down"
                }`}
              >
                <IonDatetime
                  {...remainingProps}
                  className="ion-no-padding ion-no-margin dark"
                  {...(dateValue && {
                    value: toIsoDateTime(new Date(dateValue)),
                  })}
                  onIonChange={(e: CustomEvent) => {
                    const inputVal = e.detail.value;
                    if (inputVal) {
                      const selectedDate = dayjs(inputVal)
                        .format(DEFAULT_DATE_FORMAT)
                        .toString();
                      onChange(selectedDate);
                      setStateValue(selectedDate);
                    } else if (
                      !inputVal &&
                      isEmpty(inputVal) &&
                      rules &&
                      rules?.required
                    ) {
                      setError(name, {
                        type: "required",
                        message: "This field is required.",
                      });
                    }
                    setDropdownOpen(false);
                  }}
                  showDefaultButtons={true}
                  title={`Select ${label}`}
                  onIonCancel={() => {
                    setDropdownOpen(false);
                  }}
                  hourCycle="h12"
                  minuteValues="15,30,45,0"
                  presentation={presentation ?? "date"}
                  {...(min !== undefined && {
                    min: toIsoDateTime(new Date(min)),
                  })}
                  {...(max !== undefined && {
                    max: toIsoDateTime(new Date(max)),
                  })}
                  mode="ios"
                />
              </div>
            )}
          </div>
        );
      }}
      rules={rules}
    />
  );
};

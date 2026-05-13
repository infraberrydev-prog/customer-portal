import "./MNFormInput.scss";
import React, { useEffect, useState } from "react";
import isEmpty from "lodash/isEmpty";
import {
  IonButton,
  IonCheckbox,
  IonContent,
  IonIcon,
  IonInput,
  IonLabel,
  IonPopover,
} from "@ionic/react";
import {
  alertCircleOutline,
  eyeOffOutline,
  eyeOutline,
  mailOutline,
} from "ionicons/icons";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";
import { useMaskito } from "@maskito/react";
import { MaskitoOptions, maskitoTransform } from "@maskito/core";
import { useWindowSize } from "react-use";
import { get } from "lodash";
import { useBreakpoint } from "utils/global";
import { useFormsStore } from "stores/global/forms";

// Get all props from IonInput then removed className and onIonChange to override
type OverriddentIonInputProps = Omit<
  React.ComponentProps<typeof IonInput>,
  "className" | "onIonChange" | "value"
>;

export const DEFAULT_NO_VALUE = "N/A";

// see https://ionicframework.com/docs/api/input for the IonInput props
export interface MNFormInputProps extends Partial<OverriddentIonInputProps> {
  name: string;
  noMargin?: boolean;
  className?: string;
  rules?: RegisterOptions;
  label?: string;
  sublabel?: string;
  showRequiredMarker?: boolean;
  showPasswordHelper?: boolean;
  isFormComponent?: boolean;
  isNewLetter?: boolean; // temp - dedicated for news letter input
  successMsg?: string;
  errorMsg?: string;
  showOptionalMarker?: boolean;
  mask?: MaskitoOptions;
  customOnChange?: (value: string | null | undefined) => void;
  noInputChck?: boolean;
  noInputChckDescription?: string;
  prefix?: string;
  updateSwiperHeight?: () => void;
  italicize?: boolean;
  isValidating?: boolean;
  popOver?: string;
}

/**
 * !Before using this component:
 * - Make sure parent is wrapped in <FormProvider></FormProvider>
 * - Make sure useForm methods is passed in FormProvider. Example:
 *  const useFormMethods = useForm({
 *   mode: "all",
 *   reValidateMode: "onChange",
 * });
 * <FormProvider {...useFormMethods}>
 *  <MNFormInput/>
 */

export const MNFormInput = (props: MNFormInputProps) => {
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;
  const {
    name,
    noMargin,
    className,
    rules,
    label,
    sublabel,
    type,
    customOnChange,
    showRequiredMarker,
    showPasswordHelper,
    isFormComponent,
    isNewLetter,
    successMsg,
    errorMsg,
    showOptionalMarker,
    mask,
    noInputChck,
    noInputChckDescription,
    prefix,
    updateSwiperHeight,
    italicize,
    ...remainingProps
  } = props;

  const {
    control,
    formState: { errors },
    setError,
    getValues,
    clearErrors,
    setValue,
  } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);
  const [noInputValue, setNoInputValue] = useState(false);
  const breakpoint = useBreakpoint();
  const hasErrors = !!get(errors, name);

  const errorMessage = !isEmpty(errorMsg)
    ? errorMsg
    : !isEmpty(get(errors, `${name}.message`))
    ? get(errors, `${name}.message`)
    : "Input invalid";

  const formLoading = useFormsStore((state) => state.formLoading);

  const inputMask = useMaskito({
    options: mask,
  });

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  const inputWithNoCheckValue = noInputChck && getValues(name);
  useEffect(() => {
    if (noInputValue && noInputChck) {
      clearErrors(name);
      setValue(name, DEFAULT_NO_VALUE, { shouldDirty: true });
    } else if (!noInputValue && noInputChck) {
      setValue(name, null, { shouldDirty: true });
    }
  }, [noInputValue, noInputChck]);

  useEffect(() => {
    if (
      noInputChck &&
      inputWithNoCheckValue !== undefined &&
      inputWithNoCheckValue === DEFAULT_NO_VALUE
    ) {
      setNoInputValue(true);
      clearErrors(name);
      setValue(name, DEFAULT_NO_VALUE, { shouldDirty: true });
    }
  }, [inputWithNoCheckValue, noInputChck]);

  useEffect(() => {
    if (hasErrors) {
      updateSwiperHeight?.();
    }
  }, [hasErrors, updateSwiperHeight]);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        const formattedValue = mask
          ? maskitoTransform(String(value), mask)
          : value;
        return (
          <div className="mn-input-cta ion-invalid">
            <div className="mn-label-check-cntr">
              {!isEmpty(label) && (
                <IonLabel
                  className={`mn-input-label ${
                    isSmallDevice && "isSmallDevice"
                  }`}
                >
                  <div className="mn-flex row input">
                    <div className={`mn-label-value`}>{label}</div>
                    {rules !== undefined &&
                    rules.required !== undefined &&
                    showRequiredMarker ? (
                      <span className="required">*</span>
                    ) : showOptionalMarker ? (
                      <span className={`optional ${italicize ? "italicize" : ""}`}>(Optional)</span>
                    ) : (
                      <></>
                    )}
                  </div>
                  {sublabel && <div className="mn-sublabel">{sublabel}</div>}
                </IonLabel>
              )}
              {noInputChck && (
                <div className="mn-no-input-chck">
                  <IonCheckbox
                    className="mn-no-checkbox"
                    mode="md"
                    checked={noInputValue}
                    onIonChange={() => setNoInputValue((prev) => !prev)}
                  />
                  <IonLabel className="mn-no-check-label">
                    {noInputChckDescription ? noInputChckDescription : ""}
                  </IonLabel>
                </div>
              )}
            </div>

            <IonInput
              autocomplete="new-password"
              placeholder={
                type === "tel"
                  ? "XXX XXX XXXX"
                  : props.placeholder
                  ? props.placeholder
                  : ""
              }
              {...(type === "tel" && { maxlength: 10 })}
              {...(type === "tel" && { onKeyDown: handleKeyDown })}
              {...remainingProps}
              onIonBlur={() => {
                if (isEmpty(value) && rules && rules?.required) {
                  setError(name, {
                    type: "required",
                    message: "This field is required.",
                  });
                }
              }}
              readonly={isFormComponent && formLoading}
              type={type === "password" && showPassword ? "text" : type}
              mode="md"
              className={`mn-form-input ${isSmallDevice && "isSmallDevice"} ${
                hasErrors && "ion-invalid"
              } ${true && "ion-touched"} ${
                noMargin ? "no-margin" : ""
              } ${type} ${className !== undefined ? className : ""} ${
                type === "tel" && "mn-tel-contact-number"
              }`} // !workaround istouched in react-hook-form not working??
              value={formattedValue || ""}
              disabled={noInputValue || props.disabled}
              onIonInput={({ detail: { value } }) => {
                onChange(value);
                if (customOnChange !== undefined) {
                  customOnChange(value);
                }
              }}
              fill="outline"
              // labelPlacement="stacked"
              errorText={hasErrors ? (errorMessage as string) : "Input invalid"}
              ref={async (inputRef) => {
                if (inputRef) {
                  const input = await inputRef.getInputElement();
                  inputMask(input);
                }
              }}
            >
              {isNewLetter && (
                <div slot="label">
                  <IonIcon
                    className="news-letter-icon"
                    src={mailOutline}
                  ></IonIcon>
                </div>
              )}
              {prefix && (
                <div slot="start" className={`prefix-slot ${breakpoint}`}>
                  <span>{prefix}</span>
                </div>
              )}
              <div className="end-slots" slot="end">
                {hasErrors && (
                  <IonIcon icon={alertCircleOutline} color={"danger"} />
                )}
                {type === "password" && showPasswordHelper && (
                  <IonButton
                    fill="clear"
                    color="medium"
                    className="password-helper-btn ion-no-margin ion-no-padding"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <IonIcon icon={showPassword ? eyeOutline : eyeOffOutline} />
                  </IonButton>
                )}
                {props.isValidating && <span className="mn-spinner"></span>}
                {!isEmpty(props.popOver) && (
                  <>
                    <IonIcon
                      color="primary" src={alertCircleOutline}
                      className="password-helper-btn ion-no-margin ion-no-padding"
                      id="info-popover-trigger"
                    />
                    <IonPopover
                      className={`pop-over ${breakpoint}`}
                      trigger="info-popover-trigger"
                      mode="ios"
                      side="top"
                      alignment="center"
                      keepContentsMounted={true}
                    >
                      <IonContent className="ion-padding">
                        {props.popOver}
                      </IonContent>
                    </IonPopover>
                  </>
                )}
              </div>
            </IonInput>
            {successMsg && !isEmpty(successMsg) && (
              <div className="success-msg">
                <span className="success-text">{successMsg}</span>
              </div>
            )}
          </div>
        );
      }}
      {...(!noInputValue && { rules })}
    />
  );
};

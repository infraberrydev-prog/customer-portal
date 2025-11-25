import React, { useRef, useState } from "react";
import isEmpty from "lodash/isEmpty";
import { IonIcon, IonLabel, IonTextarea } from "@ionic/react";
import { alertCircleOutline, mailOutline } from "ionicons/icons";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";

import "./MNFormTextArea.scss";
import { useWindowSize } from "react-use";
import { useFormsStore } from "../../../stores/global/forms";

// Get all props from IonTextarea then removed className and onIonChange to override
type OverriddentIonTextareaProps = Omit<
  React.ComponentProps<typeof IonTextarea>,
  "className" | "onIonChange" | "value"
>;

// see https://ionicframework.com/docs/api/input for the IonTextarea props
export interface MNFormTextAreaProps
  extends Partial<OverriddentIonTextareaProps> {
  name: string;
  noMargin?: boolean;
  className?: string;
  rules?: RegisterOptions;
  label?: string;
  optionalLabel?: string;
  showRequiredMarker?: boolean;
  value?: string;
  isFormComponent?: boolean;
  isNewLetter?: boolean; // temp - dedicated for news letter input

  customOnChange?: (value: string | null | undefined) => void;
  maxlength?: number;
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
 *  <MNFormTextArea/>
 */

export const MNFormTextArea = (props: MNFormTextAreaProps) => {
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;
  const {
    name,
    noMargin,
    className,
    rules,
    label,
    optionalLabel,
    // type,
    customOnChange,
    showRequiredMarker,
    isFormComponent,
    isNewLetter,
    maxlength,
    value = "",
    ...remainingProps
  } = props;

  const {
    control,
    formState: { errors },
  } = useFormContext();

  const ref = useRef<HTMLIonTextareaElement>(null);
  const restoreCaret = (pos: number) => {
    requestAnimationFrame(() => {
      ref.current?.getInputElement().then((el) => {
        el.setSelectionRange(pos, pos);
      });
    });
  };

  const hasErrors = !!errors && errors[name] && !isEmpty(errors[name]?.message);

  const formLoading = useFormsStore((state) => state.formLoading);

  const [text, setText] = useState<string>(value || "");
  const remainingCharacters =
    maxlength !== undefined ? maxlength - text.length : undefined;

  const handleChange = (newValue: string | null | undefined) => {
    const safeValue = newValue ?? "";

    // Ensure that the input value is capped at maxLength
    const truncatedValue =
      maxlength !== undefined && safeValue.length > maxlength
        ? safeValue.slice(0, maxlength)
        : safeValue;

    // Update the component state with the truncated value
    setText(truncatedValue);
    customOnChange?.(truncatedValue); // Trigger custom change handler
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        if (value !== text) {
          setText(value ?? "");
        }
        return (
          <div className="mn-text-area-cta ion-invalid">
            <IonLabel
              className={` mn-flex row mn-text-area-label dark ${
                isSmallDevice && "isSmallDevice"
              }`}
            >
              {label}
              {rules !== undefined &&
              rules.required !== undefined &&
              showRequiredMarker ? (
                <span className="required">*</span>
              ) : (
                optionalLabel && (
                  <div
                    className={`optional-label ${
                      isSmallDevice && "isSmallDevice"
                    }`}
                  >
                    {optionalLabel}
                  </div>
                )
              )}
            </IonLabel>
            <IonTextarea
              ref={ref}
              {...remainingProps}
              readonly={isFormComponent && formLoading}
              aria-labelledby={`${name}-label`}
              mode="md"
              className={`mn-form-text-area ${
                isSmallDevice && "isSmallDevice"
              } ${hasErrors && "ion-invalid"} ${true && "ion-touched"} ${
                noMargin ? "no-margin" : ""
              }  ${className !== undefined ? className : ""}`} // !workaround istouched in react-hook-form not working??
              value={value || ""}
              onIonInput={async (e) => {
                const el = await ref.current?.getInputElement();
                const pos = el?.selectionStart ?? 0;

                const next = e.detail.value ?? "";
                handleChange(next);
                onChange(next);

                restoreCaret(pos);
              }}
              fill="outline"
              maxlength={maxlength}
              // labelPlacement="stacked"
              errorText={
                hasErrors ? (errors[name]!.message as string) : "Input invalid"
              }
              // counterFormatter={(inputLength, maxLength) =>
              //   `${inputLength} / ${maxLength} Characters`
              // }
            >
              {isNewLetter && (
                <div slot="label">
                  <IonIcon
                    className="news-letter-icon"
                    src={mailOutline}
                  ></IonIcon>
                </div>
              )}
              <div className="end-slots" slot="end">
                {hasErrors && (
                  <IonIcon icon={alertCircleOutline} color={"danger"} />
                )}
              </div>
            </IonTextarea>

            <div className="mn-character-count">
              Characters remaining: {remainingCharacters}/
              {maxlength ?? "Unlimited"}
            </div>
          </div>
        );
      }}
      rules={rules}
    />
  );
};

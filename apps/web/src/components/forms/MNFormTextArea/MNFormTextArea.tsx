import React from "react";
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
  showRequiredMarker?: boolean;
  isFormComponent?: boolean;
  isNewLetter?: boolean; // temp - dedicated for news letter input

  customOnChange?: (value: string | null | undefined) => void;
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
    // type,
    customOnChange,
    showRequiredMarker,
    isFormComponent,
    isNewLetter,
    ...remainingProps
  } = props;

  const {
    control,
    formState: { errors },
  } = useFormContext();

  const hasErrors = !!errors && errors[name] && !isEmpty(errors[name]?.message);

  const formLoading = useFormsStore((state) => state.formLoading);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        return (
          <div className="mn-text-area-cta ion-invalid">
            <IonLabel
              className={`mn-text-area-label dark ${
                isSmallDevice && "isSmallDevice"
              }`}
            >
              {label}
              {rules !== undefined &&
              rules.required !== undefined &&
              showRequiredMarker ? (
                <span className="required">*</span>
              ) : (
                <></>
              )}
            </IonLabel>
            <IonTextarea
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
              onIonInput={({ detail: { value } }) => {
                onChange(value);
                if (customOnChange !== undefined) {
                  customOnChange(value);
                }
              }}
              fill="outline"
              // labelPlacement="stacked"
              errorText={
                hasErrors ? (errors[name]!.message as string) : "Input invalid"
              }
              counterFormatter={(inputLength, maxLength) =>
                `${inputLength} / ${maxLength} Characters`
              }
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
          </div>
        );
      }}
      rules={rules}
    />
  );
};

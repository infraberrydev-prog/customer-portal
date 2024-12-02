import isEmpty from "lodash/isEmpty";
import { IonRadio, IonRadioGroup, IonLabel } from "@ionic/react";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";

import "./MNFormRadioBox.scss";
import { useFormsStore } from "../../../stores/global/forms";
import { useBreakpoint } from "utils/global";

export interface iRadioList {
  label: string;
  name: string;
  value: string;
}

export interface MNFormRadioBoxProps {
  radioOption: iRadioList[];
  label?: string;
  name: string;
  className?: string;
  showRequiredMarker?: boolean;
  showOptionalMarker?: boolean;
  rules?: RegisterOptions;
  isFormComponent?: boolean;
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
 *  <MNFormRadioBox/>
 */
export const MNFormRadioBox = (props: MNFormRadioBoxProps) => {
  const breakpoint = useBreakpoint();
  const {
    name,
    label,
    rules,
    className,
    radioOption,
    isFormComponent,
    showOptionalMarker,
    showRequiredMarker,
  } = props;

  const {
    control,
    formState: { errors },
  } = useFormContext();
  const formLoading = useFormsStore((state) => state.formLoading);
  return (
    <div
      className={`mn-radio-content ${className ? className : ""} ${
        !!errors[name] && "error"
      }`}
    >
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => {
          return (
            <>
              {!isEmpty(label) && (
                <IonLabel className={`mn-radio-label ${breakpoint}`}>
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
              )}
              <IonRadioGroup
                className={`mn-radio-label-container ${breakpoint}`}
                value={value}
                onIonChange={({ detail: { value } }) => onChange(value)}
              >
                {radioOption.map(({ label, name, value }) => (
                  <div className="mn-radio-selection-container" key={name}>
                    <IonRadio
                      className={`mn-radio ${breakpoint}`}
                      mode="md"
                      value={value}
                      role="mn-radio"
                      labelPlacement="end"
                      disabled={isFormComponent && formLoading}
                    >
                      <div
                        className={`mn-radio-label dark ${breakpoint}`}
                        dangerouslySetInnerHTML={{ __html: label }}
                      />
                    </IonRadio>
                  </div>
                ))}
              </IonRadioGroup>
            </>
          );
        }}
        rules={rules}
      />
      {!!errors[name] && (
        <div className={`mn-radio-error-badge danger`}>
          {!!errors && errors[name] && !isEmpty(errors[name]?.message)
            ? (errors[name]!.message as string)
            : "Input invalid"}
        </div>
      )}
    </div>
  );
};

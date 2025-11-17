import isEmpty from "lodash/isEmpty";
import { useWindowSize } from "react-use";
import { IonCheckbox } from "@ionic/react";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";

import "./MNFormCheckbox.scss";
import { useFormsStore } from "../../../stores/global/forms";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { useBreakpoint } from "utils/global";

export interface MNFormCheckboxProps {
  label: string;
  name: string;
  className?: string;
  rules?: RegisterOptions;
  isFormComponent?: boolean;
  disabled?: boolean;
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
 *  <MNFormCheckbox/>
 */
export const MNFormCheckbox = (props: MNFormCheckboxProps) => {
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;
  const { name, rules, label, className, isFormComponent } = props;
  const { isOona } = useSubdomainStore();
  const breakpoint = useBreakpoint();

  const {
    control,
    formState: { errors },
  } = useFormContext();
  const formLoading = useFormsStore((state) => state.formLoading);
  return (
    <div
      className={`mn-checkbox-content ${className ? className : ""} ${
        !!errors[name] && "error"
      }`}
    >
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => {
          return (
            <div className="mn-chk-label-container">
              <IonCheckbox
                className={`mn-checkbox ${isSmallDevice && "isSmallDevice"}`}
                mode="md"
                checked={value}
                role="mn-checkbox"
                labelPlacement="end"
                onIonChange={({ detail: { checked } }) => onChange(checked)}
                disabled={props.disabled || (isFormComponent && formLoading)}
              />
              <div
                className={`mn-check-label ${!isOona && "dark"} ${
                  isSmallDevice && "isSmallDevice"
                } ${isOona && "isOona"} ${breakpoint}`}
                dangerouslySetInnerHTML={{ __html: label }}
              />
            </div>
          );
        }}
        rules={rules}
      />
      {!!errors[name] && (
        <div className={`mn-checkbox-error-badge danger`}>
          {!!errors && errors[name] && !isEmpty(errors[name]?.message)
            ? (errors[name]!.message as string)
            : "Input invalid"}
        </div>
      )}
    </div>
  );
};

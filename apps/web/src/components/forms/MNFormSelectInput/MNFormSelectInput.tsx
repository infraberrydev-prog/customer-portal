import React, { useEffect } from "react";
import get from "lodash/get";
import {
  IonInput,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonIcon,
} from "@ionic/react";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";

import "./MNFormSelectInput.scss";
import { useWindowSize } from "react-use";
import { useFormsStore } from "../../../stores/global/forms";
import { chevronDown, chevronUp } from "ionicons/icons";
import { find, isEmpty } from "lodash";
import { iFormSearchDropdownProps } from "../../../types/Global/global";

// Get all props from IonInput then removed className and onIonChange to override
type OverriddentIonInputProps = Omit<
  React.ComponentProps<typeof IonInput>,
  "className" | "onIonChange" | "value"
>;

// see https://ionicframework.com/docs/api/input for the IonInput props
export interface MNFormSelectInputProps
  extends Partial<OverriddentIonInputProps> {
  name: string;
  selectOptions: iFormSearchDropdownProps[];
  className?: string;
  rules?: RegisterOptions;
  label?: string;
  labelIcon?: string;
  noMargin?: boolean;
  showRequiredMarker?: boolean;
  showOptionalMarker?: boolean;
  isFormComponent?: boolean;
  formMode?: "editable";
  useCustomLabel?: boolean;
  updateSwiperHeight?: () => void;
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
 *  <MNFormSelectInput/>
 */
export const MNFormSelectInput = (props: MNFormSelectInputProps) => {
  const {
    name,
    selectOptions,
    className,
    rules,
    label,
    placeholder,
    noMargin,
    showRequiredMarker,
    showOptionalMarker,
    disabled,
    isFormComponent,
    labelIcon,
    formMode,
    useCustomLabel = false,
    updateSwiperHeight,
  } = props;

  const {
    control,
    formState: { errors },
    setError,
  } = useFormContext();
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;
  const errorMsg = get(errors, `${name}.message`, undefined) as
    | string
    | undefined;
  const hasErrors = !!errors && errorMsg;

  const formLoading = useFormsStore((state) => state.formLoading);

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
        const inputVal =
          value && typeof value === "object" ? value.value : value;
        return (
          <div className="mn-select-cta ion-text-wrap">
            {label && (
              <IonLabel
                className={`${
                  useCustomLabel
                    ? `mn-form-select-input-label ${
                        isSmallDevice ? "isSmallDevice" : ""
                      }`
                    : `mn-input-label ${isSmallDevice ? "isSmallDevice" : ""}`
                }`}
              >
                {label}
                {rules !== undefined && showRequiredMarker ? (
                  <span className="required">*</span>
                ) : showOptionalMarker ? (
                  <span className="optional">(Optional)</span>
                ) : (
                  <></>
                )}
              </IonLabel>
            )}
            <IonSelect
              mode="md"
              disabled={disabled || (isFormComponent && formLoading)}
              labelPlacement="stacked"
              fill="outline"
              className={`mn-select-input ${noMargin ? "no-margin" : ""} ${
                hasErrors && "error"
              } ${className !== undefined ? className : ""}`}
              placeholder={placeholder}
              interface="popover"
              interfaceOptions={{
                cssClass: "mn-select-popover",
              }}
              value={inputVal}
              onIonChange={({ detail: { value } }) => {
                const selectedOption = find(
                  selectOptions,
                  (option: iFormSearchDropdownProps) => option.value === value
                );
                // todo: recheck this implement, value: string - if using the field to edit and display, ex: settings user info | object - if use to display value using other component, ex: summary
                if (formMode && formMode === "editable") {
                  onChange(selectedOption?.value);
                } else {
                  onChange(selectedOption);
                }
              }}
              expandedIcon={chevronUp}
              toggleIcon={chevronDown}
              onIonDismiss={() => {
                if (isEmpty(value) && rules && rules?.required) {
                  setError(name, {
                    type: "required",
                    message:
                      rules && rules.required && !isEmpty(rules.required)
                        ? String(rules.required) ?? ""
                        : "This field is required.",
                  });
                }
              }}
            >
              {labelIcon && (
                <IonIcon slot="start" icon={labelIcon} aria-hidden="true" />
              )}
              {selectOptions && selectOptions.length > 0 ? (
                selectOptions.map((option, index) => (
                  <IonSelectOption
                    key={`select-option-${option.value}-${index}`}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.label}
                  </IonSelectOption>
                ))
              ) : (
                <IonSelectOption value="" disabled>
                  No matches found
                </IonSelectOption>
              )}
            </IonSelect>
            {hasErrors && (
              <span className="mn-select-error-helper">
                {errors[name] && (errors[name]?.message as string)
                  ? (errors[name]?.message as string)
                  : "Input invalid"}
              </span>
            )}
          </div>
        );
      }}
      rules={rules}
    />
  );
};

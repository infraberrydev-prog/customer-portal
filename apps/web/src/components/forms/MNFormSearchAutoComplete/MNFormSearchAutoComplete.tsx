import { useState, useEffect, useMemo, memo, FC, useRef } from "react";
import debounce from "lodash/debounce";
import isEmpty from "lodash/isEmpty";
import {
  IonInput,
  IonItem,
  IonList,
  IonLabel,
  IonIcon,
  IonSpinner,
} from "@ionic/react";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";
import {
  alertCircleOutline,
  chevronDown,
  chevronUp,
  search,
} from "ionicons/icons";

import "./MNFormSearchAutoComplete.scss";
import { useWindowSize } from "react-use";
import { useFormsStore } from "../../../stores/global/forms";
import { get } from "lodash";
import { iFormSearchDropdownProps } from "../../../types/Global/global";
import { useReimbursementRequestInfoStore } from "pages/InApp/Reimbursement/ReimbursementRequest/useReimbursmentRequestInfoStore";
import { allowOnlyAlpha, handlePasteOnlyAlpha } from "utils/lib/common";

type OverriddentIonInputProps = Omit<
  React.ComponentProps<typeof IonInput>,
  "className" | "onIonChange" | "value"
>;

export interface MNFormSearchAutoCompleteProps
  extends Partial<OverriddentIonInputProps> {
  name: string;
  label?: string;
  placeholder?: string;
  rules?: RegisterOptions;
  className?: string;
  noMargin?: boolean;
  disabled?: boolean;
  selectOptions: iFormSearchDropdownProps[];
  onSearch?: (query: string) => Promise<iFormSearchDropdownProps[]>;
  customOnChange?: (value: string | iFormSearchDropdownProps) => void;
  showRequiredMarker?: boolean;
  showOptionalMarker?: boolean;
  hideArrows?: boolean;
  queryLoading?: boolean;
  restrictToAlphaOnly?: boolean;
  updateSwiperHeight?: () => void;
}

const MNFormSearchAutoComplete: FC<MNFormSearchAutoCompleteProps> = ({
  name,
  label,
  placeholder = "Search...",
  rules,
  className,
  noMargin,
  disabled,
  selectOptions = [],
  onSearch,
  customOnChange,
  showRequiredMarker,
  showOptionalMarker,
  hideArrows,
  queryLoading,
  restrictToAlphaOnly,
  updateSwiperHeight,
}) => {
  const {
    control,
    formState: { defaultValues, errors },
    setError,
  } = useFormContext();
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;

  const [searchTerm, setSearchTerm] = useState<string>("");

  const [options, setOptions] = useState<iFormSearchDropdownProps[]>([]);
  const [showDropdown, setShowDropdown] = useState(false); // add this if the user is select from the dropdown and not by typing it

  const [selectedItem, setSelectedItem] =
    useState<null | iFormSearchDropdownProps>(null);

  const formLoading = useFormsStore((state) => state.formLoading);
  // const hasErrors = !!errors && errors[name] && !isEmpty(errors[name]?.message);
  const hasErrors = !!get(errors, name);
  const { isEditingBanks } = useReimbursementRequestInfoStore();

  const errorMessage = !isEmpty(get(errors, `${name}.message`))
    ? get(errors, `${name}.message`)
    : "Input invalid";

  // Debounce the search function
  const debouncedSearch = useMemo(() => {
    return debounce(async (query: string) => {
      if (onSearch) {
        try {
          const results = await onSearch(query);
          setOptions(!isEmpty(results) ? results : []);
        } catch (error) {
          console.error("Error fetching search options:", error);
        }
      } else {
        // Static filtering fallback
        setOptions(
          selectOptions.filter((option) =>
            option.label.toLowerCase().includes(query.toLowerCase())
          )
        );
      }
    }, 100);
  }, [onSearch, selectOptions]);

  // Cleanup for debounce
  useEffect(() => {
    return () => debouncedSearch.cancel();
  }, [debouncedSearch]);

  useEffect(() => {
    if (defaultValues && !isEmpty(defaultValues[name])) {
      setSearchTerm(defaultValues[name]);
    }
  }, [defaultValues]);

  // Handle input changes
  useEffect(() => {
    if (typeof searchTerm === "string" && searchTerm && searchTerm.trim()) {
      debouncedSearch(searchTerm);
    } else {
      setOptions([]);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (hasErrors) {
      updateSwiperHeight?.();
    }
  }, [hasErrors, updateSwiperHeight]);

  const handleSelect = (option: iFormSearchDropdownProps) => {
    setSearchTerm(option.label);
    setShowDropdown(false);
    setSelectedItem(option);
    customOnChange?.(option || "");
  };

  const containerRef = useRef<HTMLDivElement>(null); // Ref for the entire component
  const dropdownRef = useRef<HTMLIonListElement>(null); // Ref for the dropdown list

  // Handle outside clicks
  const handleClickOutside = (event: MouseEvent) => {
    if (
      containerRef.current &&
      !containerRef.current.contains(event.target as Node) &&
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setOptions(selectOptions);
  }, [selectOptions]);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        const inputVal =
          value && typeof value === "object" ? value.label : value ? value : "";
        return (
          <div
            className={`mn-input-cta ${className} ${
              hasErrors ? "has-error" : ""
            }`}
            role="combobox"
            aria-expanded={showDropdown}
          >
            {!isEmpty(label) && (
              <IonLabel
                className={`mn-input-label ${isSmallDevice && "isSmallDevice"}`}
              >
                {label}
                {rules?.required && showRequiredMarker ? (
                  <span className="required">*</span>
                ) : showOptionalMarker ? (
                  <span className="optional">(optional)</span>
                ) : null}
              </IonLabel>
            )}
            <div className="mn-search-input-cntr" ref={containerRef}>
              <IonInput
                autocomplete="off"
                type="text"
                mode="md"
                fill="outline"
                // onIonFocus={() => setShowDropdown(true)}
                onIonBlur={() => {
                  // set field into an empty if the use doesn't select any of the dropdown and just clicked outside of the autocomplete field
                  if (!selectedItem && typeof value !== "object") {
                    if (rules && rules.required) {
                      if (typeof value === "string" && !isEmpty(value)) {
                        if (isEditingBanks) {
                          setError(name, {
                            type: "custom",
                            message: "Invalid bank name.",
                          });
                        } else {
                          setError(name, {
                            type: "custom",
                            message: "Invalid Input Value.",
                          });
                        }
                      } 
                    } else if (!isEmpty(value) && typeof value === "string") {
                      setError(name, {
                        type: "custom",
                        message: "Invalid Input Value.",
                      });
                    } 
                    // else {
                    //   setError(name, {
                    //     type: "required",
                    //     message: "Select Bank Name",
                    //     // message: "No matching results",
                    //   });
                    // }
                  }
                }}
                placeholder={placeholder}
                value={inputVal}
                onKeyDown={restrictToAlphaOnly ? allowOnlyAlpha : undefined}
                onPaste={restrictToAlphaOnly ? handlePasteOnlyAlpha : undefined}
                onIonInput={({ detail: { value } }) => {
                  setShowDropdown(true);
                  setSearchTerm(value || "");
                  onChange(value);
                  setSelectedItem(null);
                }}
                readonly={formLoading}
                className={`mn-form-input ${isSmallDevice && "isSmallDevice"} ${
                  hasErrors && "ion-invalid"
                } ${true && "ion-touched"} ${noMargin ? "no-margin" : ""} ${
                  className !== undefined ? className : ""
                } `} // !workaround istouched in react-hook-form not working??
                disabled={disabled}
                errorText={
                  hasErrors ? (errorMessage as string) : "Input invalid"
                }
              >
                <div slot="label">
                  <IonIcon
                    className="mn-search-icons search"
                    src={search}
                  ></IonIcon>
                </div>
                <div className="end-slots" slot="end">
                  {hasErrors && (
                    <IonIcon icon={alertCircleOutline} color={"danger"} />
                  )}
                  {!hideArrows && (
                    <IonIcon
                      className={`mn-search-icons ${
                        showDropdown ? "up" : "down"
                      }`}
                      src={showDropdown ? chevronUp : chevronDown}
                    ></IonIcon>
                  )}
                </div>
              </IonInput>
              {showDropdown && !isEmpty(searchTerm) && (
                <IonList
                  ref={dropdownRef}
                  className={`mn-autocomplete-dropdown ${hasErrors && "error"}`}
                >
                  {queryLoading && (
                    <IonItem lines="none">
                      <IonSpinner color="primary" />
                    </IonItem>
                  )}
                  {!queryLoading &&
                    options.map((option, index) => (
                      <IonItem
                        lines="none"
                        type="button"
                        key={`${option.value}_${index}`}
                        className={`mn-search-item`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelect(option);
                          onChange(option);
                        }}
                      >
                        <IonLabel className="mn-search-item-label dark">
                          {option.label}
                        </IonLabel>
                      </IonItem>
                    ))}
                  {!queryLoading && options.length === 0 && (
                    <div className="mn-search-item">
                      <IonLabel className="mn-search-item-label dark">
                        No Matching results
                      </IonLabel>
                    </div>
                  )}
                </IonList>
              )}
            </div>
          </div>
        );
      }}
      rules={rules}
    />
  );
};

export default memo(MNFormSearchAutoComplete);

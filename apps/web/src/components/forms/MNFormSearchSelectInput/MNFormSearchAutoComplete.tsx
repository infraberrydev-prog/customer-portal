import React, { useState, useEffect, useRef } from "react";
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

export interface iSelectOptions {
  value: string | number | undefined;
  label: string;
}

export interface MNFormSearchAutoCompleteProps {
  name: string;
  label?: string;
  placeholder?: string;
  rules?: RegisterOptions;
  className?: string;
  noMargin?: boolean;
  disabled?: boolean;
  selectOptions?: iSelectOptions[];
  onSearch?: (query: string) => Promise<iSelectOptions[]>;
  customOnChange?: (value: string | null | undefined) => void;
  showRequiredMarker?: boolean;
  showOptionalMarker?: boolean;
}

export const MNFormSearchAutoComplete = ({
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
}: MNFormSearchAutoCompleteProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const { height } = useWindowSize();
  const isSmallDevice = height <= 667;

  const [searchTerm, setSearchTerm] = useState("");
  const [options, setOptions] = useState<iSelectOptions[]>(selectOptions);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1); // Track keyboard navigation

  const formLoading = useFormsStore((state) => state.formLoading);
  const hasErrors = !!errors && errors[name] && !isEmpty(errors[name]?.message);
  const inputRef = useRef<HTMLIonInputElement>(null);

  // Debounced search handler
  const debouncedSearch = debounce(async (query: string) => {
    if (onSearch) {
      setLoading(true);
      try {
        const results = await onSearch(query);
        setOptions(results);
      } catch (error) {
        console.error("Error fetching search options:", error);
      } finally {
        setLoading(false);
      }
    } else {
      // Static filtering
      setOptions(
        selectOptions.filter((option) =>
          option.label.toLowerCase().includes(query.toLowerCase())
        )
      );
    }
  }, 300);

  // Handle input change
  useEffect(() => {
    if (searchTerm) {
      setShowDropdown(true);
      debouncedSearch(searchTerm);
    } else {
      setShowDropdown(false);
      setOptions(selectOptions);
    }
    return debouncedSearch.cancel; // Cleanup on unmount
  }, [searchTerm]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => Math.min(prev + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && focusedIndex >= 0) {
      e.preventDefault();
      handleSelect(options[focusedIndex]);
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  const handleSelect = (option: iSelectOptions) => {
    setSearchTerm(option.label);
    setShowDropdown(false); // Hide dropdown on selection
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    setTimeout(() => {
      e.stopPropagation();
      const relatedTarget = e.relatedTarget as HTMLElement;
      if (relatedTarget?.classList.contains("mn-search-item")) {
        return;
      }
      setShowDropdown(false);
    }, 100);
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange } }) => (
        <div
          className={`mn-input-cta ${className}`}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          role="combobox"
          aria-expanded={showDropdown}
        >
          {!isEmpty(label) && (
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
          )}
          <input hidden autoComplete="off" type="text" />
          <IonInput
            ref={inputRef}
            autocomplete="off"
            type="text"
            mode="md"
            fill="outline"
            placeholder={placeholder}
            value={searchTerm}
            onIonInput={({ detail: { value } }) => {
              onChange(value);
              setSearchTerm(value ?? "");
              customOnChange?.(value);
            }}
            onIonFocus={() => setShowDropdown(true)}
            readonly={formLoading}
            className={`mn-form-input ${isSmallDevice && "isSmallDevice"} ${
              hasErrors && "ion-invalid"
            } ${true && "ion-touched"} ${noMargin ? "no-margin" : ""} } ${
              className !== undefined ? className : ""
            } `} // !workaround istouched in react-hook-form not working??
            disabled={disabled}
            errorText={
              hasErrors ? (errors[name]!.message as string) : "Input invalid"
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
              <IonIcon
                className={`mn-search-icons ${showDropdown ? "up" : "down"}`}
                src={showDropdown ? chevronUp : chevronDown}
              ></IonIcon>
            </div>
          </IonInput>
          {showDropdown && (
            <IonList className="mn-autocomplete-dropdown swiper-no-swiping ion-no-margin ion-no-padding">
              {loading && (
                <IonItem lines="none">
                  <IonSpinner color="primary" />
                </IonItem>
              )}
              {!loading &&
                options.map((option, index) => (
                  <div
                    key={option.value}
                    className={`mn-search-item mn-color dark ${
                      focusedIndex === index ? "focused" : ""
                    } ion-no-margin ion-no-padding`}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      onChange(option.value);
                      handleSelect(option);
                    }}
                    onTouchStart={(e) => {
                      e.stopPropagation();
                      onChange(option.value);
                      handleSelect(option);
                    }}
                    tabIndex={0} // Allow focus for blur handling
                  >
                    <IonLabel className="mn-search-item-label">
                      {option.label}
                    </IonLabel>
                  </div>
                ))}
              {!loading && options.length === 0 && (
                <div
                  className={`mn-search-item mn-color dark  ion-no-margin ion-no-padding`}
                >
                  <IonLabel className="mn-search-item-label">
                    No results found
                  </IonLabel>
                </div>
              )}
            </IonList>
          )}
        </div>
      )}
      rules={rules}
    />
  );
};

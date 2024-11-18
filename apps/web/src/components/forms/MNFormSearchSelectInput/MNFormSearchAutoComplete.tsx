import { useState, useEffect } from "react";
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

// Select option interface
export interface iSelectOptions {
  value: string | number | undefined;
  label: string;
}

// Extend IonInput props for custom component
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

  const formLoading = useFormsStore((state) => state.formLoading);
  const hasErrors = !!errors && errors[name] && !isEmpty(errors[name]?.message);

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

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange } }) => (
        <div className={`mn-input-cta ${className}`}>
          {label && (
            <IonLabel
              className={`mn-input-label ${isSmallDevice && "isSmallDevice"}`}
            >
              {label}
            </IonLabel>
          )}
          {/* to force browser not to suggest or fill auto */}
          <input hidden autoComplete="off" />
          <IonInput
            autocomplete="new-password"
            type="text"
            mode="md"
            fill="outline"
            placeholder={placeholder}
            value={searchTerm}
            onIonInput={({ detail: { value } }) => {
              onChange(value);
              setSearchTerm(value ?? "");
              if (customOnChange !== undefined) {
                customOnChange(value);
              }
            }}
            onIonFocus={() => setShowDropdown(true)}
            readonly={formLoading}
            className={`mn-form-input ${isSmallDevice && "isSmallDevice"} ${
              hasErrors && "ion-invalid"
            } ${true && "ion-touched"} ${noMargin ? "no-margin" : ""} ${
              className !== undefined ? className : ""
            } `}
            errorText={
              hasErrors ? (errors[name]!.message as string) : "Input invalid"
            }
            disabled={disabled}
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
            <IonList className="mn-autocomplete-dropdown ion-no-margin ion-no-padding">
              {loading && (
                <IonItem lines="none">
                  <IonSpinner />
                </IonItem>
              )}
              {!loading &&
                options.map((option) => (
                  <IonItem
                    lines="none"
                    key={option.value}
                    button
                    onClick={() => {
                      onChange(option.value);
                      setSearchTerm(option.label);
                      setShowDropdown(false);
                    }}
                  >
                    {option.label}
                  </IonItem>
                ))}
              {!loading && options.length === 0 && (
                <IonItem lines="none">No results found</IonItem>
              )}
            </IonList>
          )}
        </div>
      )}
      rules={rules}
    />
  );
};

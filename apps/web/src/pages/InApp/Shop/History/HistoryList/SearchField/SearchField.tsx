import { useRef } from "react";

import { IonSearchbar } from "@ionic/react";

import { useBreakpoint } from "utils/global";
import {
  handleInputKeyValidation,
  handleInputPasteValidation,
  InputValidators,
} from "utils/lib/validations/textInput";

interface SearchFieldProps {
  inputVal: string;
  onChange: (value: string) => void;
}

const SearchField = ({ inputVal, onChange }: SearchFieldProps) => {
  const inputValidators = InputValidators.alphaNumericWithCustomSymbols(".@_+");

  const breakpoint = useBreakpoint();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearch = (value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      onChange(value ?? "");
    }, 500); // 500ms delay
  };

  // JSX
  return (
    <IonSearchbar
      placeholder="Type ref no., recipient name or email"
      className={`mn-search-input ${breakpoint}`}
      value={inputVal}
      onKeyDown={(e) => handleInputKeyValidation(e, inputValidators)}
      onPaste={(e) => handleInputPasteValidation(e, inputValidators)}
      onIonInput={({ detail: { value } }) => handleSearch(value ?? "")}
    />
  );
};

export default SearchField;

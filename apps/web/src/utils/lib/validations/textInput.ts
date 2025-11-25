import { isControlKey } from "../common";

type ValidationOptions = {
  allowedSymbols?: string; // extra literal symbols, e.g. ".,'&-"
  allowSpace?: boolean; // allow whitespace
  allowNumeric?: boolean; // allow numbers
};

// Reusable configurations for common cases
export const InputValidators = {
  alphaNumeric: { allowedSymbols: "", allowSpace: false },
  alphaNumericWithSpace: { allowedSymbols: "", allowSpace: true },
  alphaNumericWithSymbols: { allowedSymbols: ".,'&-", allowSpace: true },
  alphaNumericWithCustomSymbols: (symbols: string, allowSpace = true) => ({
    allowedSymbols: symbols,
    allowSpace,
  }),
  alphaWithCustomSymbols: (
    symbols: string,
    allowSpace = true,
    allowNumeric = false
  ) => ({
    allowedSymbols: symbols,
    allowSpace,
    allowNumeric,
  }),
};

// Helper to safely escape regex special chars (like ., *, +, etc.)
const escapeRegex = (text: string) =>
  text.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");

// Build regex dynamically based on allowed symbols and spaces
const createValidationRegex = ({
  allowedSymbols = "",
  allowSpace = false,
  allowNumeric = true,
}: ValidationOptions) => {
  const space = allowSpace ? "\\s" : "";
  const numeric = allowNumeric ? "0-9" : "";
  const escapedSymbols = escapeRegex(allowedSymbols);
  return new RegExp(`^[a-zA-ZñÑ${numeric}${space}${escapedSymbols}]+$`);
};

// Generic validator for key events
export const handleInputKeyValidation = (
  e: React.KeyboardEvent,
  options: ValidationOptions = {}
) => {
  const regex = createValidationRegex(options);
  const key = e.key;
  const isAllowedChar = regex.test(key);

  if (!isAllowedChar && !isControlKey(e)) {
    e.preventDefault();
  }
};

// Generic validator for paste events
export const handleInputPasteValidation = (
  e: React.ClipboardEvent,
  options: ValidationOptions = {}
) => {
  const regex = createValidationRegex(options);
  const pasted = e.clipboardData.getData("text");

  if (!regex.test(pasted)) {
    e.preventDefault();
  }
};

export const validateNotEmpty = (v: string) =>
  v.trim().length > 0 || "This field cannot be empty or spaces only.";

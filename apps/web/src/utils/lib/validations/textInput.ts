import { isControlKey } from "../common";

type ValidationOptions = {
  allowedSymbols?: string; // extra literal symbols, e.g. ".,'&-"
  allowSpace?: boolean; // allow whitespace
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
};

// Helper to safely escape regex special chars (like ., *, +, etc.)
const escapeRegex = (text: string) =>
  text.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");

// Build regex dynamically based on allowed symbols and spaces
const createValidationRegex = ({
  allowedSymbols = "",
  allowSpace = false,
}: ValidationOptions) => {
  const space = allowSpace ? "\\s" : "";
  const escapedSymbols = escapeRegex(allowedSymbols);
  return new RegExp(`^[a-zA-ZñÑ0-9${space}${escapedSymbols}]+$`);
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

export const getMinLengthValidationMsg = (length: number) => {
  return `Must be at least ${length} ${
    length < 1 ? "character" : "characters"
  }.`;
};

export const getMaxLengthValidationMsg = (length: number) => {
  return `Must not exceed ${length} character.`;
};

export const getMinLengthBankValidationMsg = (length: number) => {
  return `Must be at least ${length} ${
    length < 1 ? "character" : "characters"
  }.`;
};

export const getMaxLengthBankValidationMsg = (length: number) => {
  return `Must not exceed ${length} character.`;
};

export const DEFAULT_MAX = 80;

export const DEFAULT_ID_MAX = 13;

export const DEFAULT_BANK_ID_MIN_MAX = {
  minLength: {
    value: 10,
    message: getMinLengthBankValidationMsg(10),
  },
  maxLength: {
    value: 18,
    message: getMaxLengthBankValidationMsg(18),
  },
};

export const DEFAULT_MIN_MAX = {
  minLength: {
    value: 1,
    message: getMinLengthValidationMsg(1),
  },
  maxLength: {
    value: DEFAULT_MAX,
    message: getMaxLengthValidationMsg(80),
  },
};
export const DEFAULT_DATE_FORMAT = "DD-MMM-YYYY";

export const DEFAULT_NUMBER_ONLY = /^[0-9]+$/;
export const DEFAULT_REGEX_VALIDATION =
  /^(?!\s*$)(?!.*\s{2,})(N\/A|[a-zA-Z0-9ñÑ'.,\- ]+)$/;

// allow only letters (A-Z, a-z) | spaces | numbers (0-9) | commas (,) | periods (.) | apostrophes (') | ampersands (&)| dash (-)| Enye (ñ) or (Ñ)
export const DEFAULT_REGEX_SEARCH_VALIDATION = /^[A-Za-z0-9 ñÑ,.'&-]+$/;

export const DEFAULT_PATTERN = (fieldName: string) => ({
  pattern: {
    value: DEFAULT_REGEX_VALIDATION, // (?!.*\s{2,}) prevent two or more consecutive spaces
    message: `Invalid ${fieldName.toLocaleLowerCase()}`,
  },
});

export const SUFFIX_EXTN_PATTERN = (fieldName: string) => ({
  pattern: {
    value: /^[IVJRSivjrs.,]+$/,
    message: `Invalid ${fieldName.toLocaleLowerCase()}`,
  },
});

export const ID_PATTERN = (fieldName: string) => ({
  pattern: {
    value: /^[A-Za-z0-9-]{1,13}$/,
    message: `Invalid ${fieldName.toLocaleLowerCase()}`,
  },
});

export const currencyRangeValidator =
  (min: number, max: number) => (val: string) => {
    const parsed = parseFloat(val.replace(/,/g, ""));
    if (isNaN(parsed)) return "Enter a valid number";
    if (parsed < min) return `Minimum allowed is ${min.toLocaleString()}`;
    if (parsed > max) return `Maximum allowed is ${max.toLocaleString()}`;
    return true;
  };

export const DEFAULT_NAME_PATTERN = (fieldName: string) => ({
  pattern: {
    value: /^(?!\s*$)(?!.*\s{2,})(N\/A|[A-Za-zÑñ0-9.,'\- ]+)$/, // (?!.*\s{2,}) prevent two or more consecutive spaces
    message: `Invalid ${fieldName.toLocaleLowerCase()}`,
  },
});

export const getMinLengthValidationMsg = (length: number) => {
  return `Must be at least ${length} ${
    length < 1 ? "character" : "characters"
  }.`;
};

export const getMaxLengthValidationMsg = (length: number) => {
  return `Must not exceed ${length} character.`;
};

export const DEFAULT_MAX = 80;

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

export const DEFAULT_PATTERN = {
  pattern: {
    value: /^[A-Za-zÑñ.\- ]+$/,
    message: "Only alphabetic characters, '.', '-', 'ñ', 'Ñ', and spaces",
  },
};

export const SUFFIX_EXTN_PATTERN = {
  pattern: {
    value: /^[IVJRSivjrs.]+$/,
    message: "Only characters 'I', 'V', 'J', 'R', 'S', and '.'",
  },
};

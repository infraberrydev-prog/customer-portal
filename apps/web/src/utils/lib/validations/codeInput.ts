interface CodePatternValidation {
  value: RegExp;
  message: string;
}

export const createCodePattern = (
  segmentLength: number,
  segmentCount: number,
  delimiter = "-"
): { 
  pattern: CodePatternValidation; 
  formatter: (value: string, prevValue?: string) => string
} => {
  const characterPattern = "a-zA-Z0-9";
  const validationPatterns: string[] = [];
  const formatPatterns: string[] = [];

  for (let i = 0; i < segmentCount; i++) {
    const commonPattern = `[${characterPattern}]{${segmentLength}}`;
    validationPatterns.push(commonPattern);

    if (i === segmentCount - 1) {
      formatPatterns.push(`(${characterPattern}{0,${segmentLength}})`);
    } else {
      formatPatterns.push(`(${commonPattern})`);
    }
  }

  const formatter = (input: string, prevValue?: string) => {
    if (
      prevValue &&
      prevValue.length > input.length &&
      prevValue[prevValue.length - 1] === delimiter
    ) {
      return input;
    }
    const cleaned = input.replace(new RegExp(`[^${characterPattern}]`, "g"), "");
    const parts: string[] = [];

    for (let i = 0; i < segmentCount; i++) {
      const start = i * segmentLength;
      const part = cleaned.slice(start, start + segmentLength);
      if (!part) break;
      parts.push(part);
    }

    return parts.join(delimiter);
  };

  return {
    pattern: {
      value: new RegExp(`^${validationPatterns.join(`\\${delimiter}`)}$`),
      // message: `Code must be in format: ${"XXXX-".repeat(
      //   segmentCount - 1
      // )}XXXX)`,
      message: "Invalid Shop Code entered",
    }, formatter,
  };
};

export const createProductCodePattern = () => {
  const pattern = /^MED\d{4}-\d{6}$/;

  const formatter = (value: string) => {
    // Remove non-alphanumeric chars
    const raw = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

    const prefix = raw.slice(0, 3);
    const firstDigits = raw.slice(3, 7);
    const lastDigits = raw.slice(7, 13);

    let formatted = prefix;

    if (firstDigits) formatted += firstDigits;
    if (lastDigits) formatted += `-${lastDigits}`;

    return formatted.slice(0, 14);
  };

  return {
    pattern: {
      value: pattern,
      message: "Product code must follow BrandCode+ProductCode-6UniqueAlphanumeric format",
    },
    formatter,
  };
};


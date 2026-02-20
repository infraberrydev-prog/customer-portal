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
  const pattern = /^[A-Z0-9]+-[A-Z0-9]{6}$/;

  const formatter = (value: string) => {
    const raw = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

    if (raw.length <= 6) return raw;
    const prefix = raw.slice(0, raw.length - 6);
    const lastSix = raw.slice(-6);

    // Only insert dash once there are exactly 6 digits
    if (lastSix.length === 6) {
      return `${prefix}-${lastSix}`;
    }

    return raw;
  };

  return {
    pattern: {
      value: pattern,
      message: "Invalid product code",
    },
    formatter,
  };
};

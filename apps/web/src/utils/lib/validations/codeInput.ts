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

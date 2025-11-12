interface CodePatternValidation {
  value: RegExp;
  message: string;
}

export const createCodePattern = (
  segmentLength: number,
  segmentCount: number,
  delimiter = "-"
): { pattern: CodePatternValidation; formatter: (value: string) => string } => {
  const characterPattern = "[a-zA-Z0-9]";
  const validationPatterns: string[] = [];
  const formatPatterns: string[] = [];

  for (let i = 0; i < segmentCount; i++) {
    const commonPattern = `${characterPattern}{${segmentLength}}`;
    validationPatterns.push(commonPattern);

    if (i === segmentCount - 1) {
      formatPatterns.push(`(${characterPattern}{0,${segmentLength}})`);
    } else {
      formatPatterns.push(`(${commonPattern})`);
    }
  }

  return {
    pattern: {
      value: new RegExp(`^${validationPatterns.join(`\\${delimiter}`)}$`),
      message: `Code must be in format: ${"XXXX-".repeat(
        segmentCount - 1
      )}XXXX)`,
    },
    formatter: (value: string) => {
      const replaceValue = Array.from(
        { length: segmentCount },
        (_, i) => `$${i + 1}`
      ).join(delimiter);
      return (
        value?.replace(
          new RegExp(`^${formatPatterns.join("")}$`),
          replaceValue
        ) ?? ""
      );
    },
  };
};

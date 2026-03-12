export const ACCIDENT_NAME = "Accident";
export const EMERGENCY_NAME = "Emergency";

export const renameEmergencyForWindowPeriod = (
  isInWindowPeriod: boolean,
  name: string
): string => {
  if (
    isInWindowPeriod &&
    name.toLowerCase().includes(EMERGENCY_NAME.toLowerCase())
  ) {
    return ACCIDENT_NAME;
  }
  return name;
};

import { isEmpty } from "lodash";
import { DEFAULT_NO_VALUE } from "./MNFormInput";

export const parsedNoValueField = (middleNameVal: string) => {
  return isEmpty(middleNameVal)
    ? DEFAULT_NO_VALUE
    : middleNameVal === DEFAULT_NO_VALUE
    ? ""
    : middleNameVal;
};

import { MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox"

export const MEMBER_FILTER = [
  {
    label: `All`,
    name: "all",
    className: "ion-no-padding ion-no-margin",
  },
  {
    label: `Mediflex ID`,
    name: "mediflex_id",
    className: "ion-no-padding ion-no-margin",
  },
  {
    label: `Status`,
    name: "status",
    className: "ion-no-padding ion-no-margin",
  },
  {
    label: `Gender`,
    name: "gender",
    className: "ion-no-padding ion-no-margin",
  }
] as MNFormCheckboxProps[];
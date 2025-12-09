import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";

export interface RedeemVoucherForm {
  secretKey: string;
}

export const FIELD_NAME_SECRET_KEY = "Secret Key";

export const getFormProps = () => {
  return {
    secretKeyField: {
      label: FIELD_NAME_SECRET_KEY,
      name: "secretKey",
      type: "password",
      placeholder: "Enter Secret Key",
      showRequiredMarker: true,
      rules: {
        required: "This field is required",
      },
    } as MNFormInputProps,
  };
};

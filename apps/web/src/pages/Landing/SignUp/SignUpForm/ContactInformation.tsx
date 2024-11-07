import { IonLabel } from "@ionic/react";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../../../components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "../../../../components/forms/MNFormSelectInput/MNFormSelectInput";
import "./SignUpForm.scss";
import { emailValidation } from "../../../../utils/lib/common";

const ContactInformation = () => {
  const streetAddressField: MNFormInputProps = {
    label: "Street Address",
    name: "streetAddress",
    type: "text",
    placeholder: "Street Address",
    rules: {
      required: "This is required.",
    },
    showRequiredMarker: true,
  };
  const municipalityCityField: MNFormSelectInputProps = {
    label: "Municipality / City",
    name: "municipalityCity",
    type: "text",
    placeholder: "Municipality / City",
    showRequiredMarker: true,
    selectOptions: [{ value: "manila", key: "manila", label: "Manila" }], // todo: update this API integration
    rules: {
      required: "Please select a Municipality / City",
    },
  };

  const provinceField: MNFormSelectInputProps = {
    label: "Province",
    name: "province",
    type: "text",
    placeholder: "Province",
    showRequiredMarker: true,
    selectOptions: [{ value: "bulacan", key: "bulacan", label: "Bulacan" }], // todo: update this API integration
    rules: {
      required: "Please select a Province",
    },
  };

  const zipCodeField: MNFormInputProps = {
    label: "ZIP Code",
    name: "zipCode",
    type: "text",
    placeholder: "Enter Zip code",
  };

  const emailField: MNFormInputProps = {
    label: "Email Address",
    name: "emailAddress",
    type: "email",
    placeholder: "email@domain.com",
    showRequiredMarker: true,
    rules: {
      required: "This is required.",
      pattern: emailValidation(),
    },
  };

  const contactNumberField: MNFormInputProps = {
    name: "contactNumber",
    label: "Contact Number",
    rules: {
      required: "this is required",
    },
    showRequiredMarker: true,
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  return (
    <div className="fields-container">
      <IonLabel className="field-title">Contact Information</IonLabel>
      <div className="field-row">
        <MNFormInput {...streetAddressField} />
        <MNFormSelectInput {...provinceField} />
      </div>
      <div className="field-row">
        <MNFormSelectInput {...municipalityCityField} />
        <MNFormInput {...zipCodeField} />
      </div>
      <div className="field-row">
        <MNFormInput {...emailField} />
        <MNFormInput
          maxlength={10}
          onKeyDown={handleKeyDown}
          type="tel"
          {...contactNumberField}
        />
      </div>
    </div>
  );
};

export default ContactInformation;

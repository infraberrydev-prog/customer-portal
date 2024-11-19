import { IonLabel } from "@ionic/react";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../../../components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "../../../../components/forms/MNFormSelectInput/MNFormSelectInput";
import { GENDER_CONFIG } from "../../../../types/Global/constants";
import "./SignUpForm.scss";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "../../../../components/forms/MNFormDateInput/MNFormDateInput";
import { MNFormSearchAutoComplete } from "../../../../components/forms/MNFormSearchSelectInput/MNFormSearchAutoComplete";

const PersonalInformation = () => {
  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "Enter First Name",
    rules: {
      required: "This is required.",
    },
    showRequiredMarker: true,
  };
  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    placeholder: "Enter Last Name",
    rules: {
      required: "This is required.",
    },

    showRequiredMarker: true,
  };

  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middleName",
    type: "text",
    placeholder: "Enter Middle Name",
  };

  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extensionName",
    type: "text",
    placeholder: "Jr., Sr., I, II, III, etc. ",
  };

  const genderField: MNFormSelectInputProps = {
    label: "Gender",
    name: "gender",
    type: "text",
    placeholder: "Select a gender",
    selectOptions: Object.entries(GENDER_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Please select a gender",
    },
    showRequiredMarker: true,
  };

  const dateOfBirthField: MNFormDateInputProps = {
    label: "Date of Birth",
    name: "dateOfBirth",
    title: "Date of Birth",
    presentation: "date",
    rules: {
      required: "This is required.",
    },
    showRequiredMarker: true,
  };

  return (
    <div className="fields-container">
      <IonLabel className="field-title">Personal Information</IonLabel>
      <MNFormSearchAutoComplete
        name="country"
        label="Country"
        placeholder="Search for a country..."
        selectOptions={[
          { value: "us", label: "United States" },
          { value: "ca", label: "Canada" },
          { value: "mx", label: "Mexico" },
          { value: "au", label: "Australia" },
        ]}
        onSearch={async (query) => {
          // Simulate an API call
          return new Promise((resolve) =>
            setTimeout(() => {
              const results = [
                { value: "us", label: "United States" },
                { value: "ca", label: "Canada" },
                { value: "mx", label: "Mexico" },
                { value: "au", label: "Australia" },
              ].filter((item) =>
                item.label.toLowerCase().includes(query.toLowerCase())
              );
              resolve(results);
            }, 500)
          );
        }}
        rules={{ required: "Country is required" }}
      />

      <div className="field-row">
        <MNFormInput {...firstNameField} />
        <MNFormInput {...lastNameField} />
      </div>
      <div className="field-row">
        <MNFormInput {...middleNameField} />
        <MNFormInput {...extensionNameField} />
      </div>
      <div className="field-row">
        <MNFormSelectInput {...genderField} />
        <MNFormDateInput {...dateOfBirthField} isFormComponent />
      </div>
    </div>
  );
};

export default PersonalInformation;

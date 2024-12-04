import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import "./UserInfo.scss";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";
import dayjs from "dayjs";
import { MNButton } from "components/MNButton/MNButton";
import { useEffect } from "react";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { GENDER_CONFIG } from "types/Global/constants";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";

interface iUserInfoForm {
  firstName: string;
  lastName: string;
  middleName: string;
  extensionName: string;
  gender: string;
  dateOfBirth: string;
  height: string;
  weight: string;
  bmi: string;
  bloodPressure: string;
  bloodSugar: string;
  contactNumber: string;
}

const UserInfo = () => {
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iUserInfoForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, setValue } = useFormMethods;

  const dateOfBirthField: MNFormDateInputProps = {
    label: "Date of Birth",
    name: "dateOfBirth",
    title: "Date of Birth",
    presentation: "date",
    showRequiredMarker: true,
    rules: {
      required: "This is required.",
    },
  };

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "Enter First Name",
    showRequiredMarker: true,
    rules: {
      required: "This is required.",
    },
  };
  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    placeholder: "Enter Last Name",
    showRequiredMarker: true,
    rules: {
      required: "This is required.",
    },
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
    placeholder: "Jr., Sr., I, II, III, etc.",
  };

  const genderField: MNFormSelectInputProps = {
    label: "Gender",
    name: "gender",
    type: "text",
    placeholder: "Select a gender",
    showRequiredMarker: true,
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
  };

  const streeAddressField: MNFormInputProps = {
    label: "Street Address",
    name: "streetAddress",
    type: "text",
    placeholder: "Enter Street Address",
    showRequiredMarker: true,
    rules: {
      required: "Please Enter Street Address",
    },
  };

  const municipalityField: MNFormSelectInputProps = {
    label: "Municipality / City",
    name: "municipality",
    type: "text",
    placeholder: "Select Municipality / City",
    showRequiredMarker: true,
    selectOptions: Object.entries({ mm: { name: "Taguig City", id: 1 } }).map(
      ([key, value]) => {
        return {
          value: value.id,
          key: key,
          label: value.name,
        };
      }
    ),
    rules: {
      required: "Please Select Municipality / City",
    },
  };

  const provinceField: MNFormSelectInputProps = {
    label: "Province",
    name: "province",
    type: "text",
    placeholder: "Please Select Province",
    showRequiredMarker: true,
    selectOptions: Object.entries({ ph: { name: "Metro Manila", id: 1 } }).map(
      ([key, value]) => {
        return {
          value: value.id,
          key: key,
          label: value.name,
        };
      }
    ),
    rules: {
      required: "Please Select Province",
    },
  };

  const zipCodeField: MNFormInputProps = {
    label: "Zip Code",
    name: "zipCode",
    type: "text",
    placeholder: "Enter Zip Code",
  };

  const emailField: MNFormInputProps = {
    label: "Email",
    name: "email",
    type: "text",
    placeholder: "juandelacruz@gmail.com",
    disabled: true,
    defaultValue: "juandelacruz@gmail.com",
  };

  const contactNumberField: MNFormInputProps = {
    label: "Contact Number",
    name: "contactNumber",
    type: "text",
    placeholder: "+63",
    showRequiredMarker: true,
    rules: {
      required: "Please Enter Contact Number",
    },
  };

  const registrationDateField: MNFormInputProps = {
    label: "Date of Registration",
    name: "contactNumber",
    type: "text",
    placeholder: "11/11/2024",
    disabled: true,
  };

  const onSubmit: SubmitHandler<iUserInfoForm> = (data) => {
    console.log("data -- ", data);
    const dateOfBirth = dayjs(data.dateOfBirth).toString();
    console.log("dateOfBirth ---- ", dateOfBirth);
  };

  useEffect(() => {
    setValue("dateOfBirth", dayjs(new Date()).toString());
  }, []);

  const lastUpdateDate = dayjs(new Date()).format("MMM DD, YYYY hh:mm A");
  return (
    <div
      className={`user-info-card mn-card secondary mn-border-color ${breakpoint}`}
    >
      <FormProvider {...useFormMethods}>
        <div className="user-form-ctnr">
          <div className="mn-flex gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...firstNameField} />
            <MNFormInput className="user-info-inputs" {...lastNameField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...middleNameField} />
            <MNFormInput className="user-info-inputs" {...extensionNameField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormSelectInput className="user-info-inputs" {...genderField} />
            <MNFormDateInput
              className="user-info-inputs"
              {...dateOfBirthField}
              isFormComponent
            />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...streeAddressField} />
            <MNFormSelectInput
              className="user-info-inputs"
              {...municipalityField}
            />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormSelectInput
              className="user-info-inputs"
              {...provinceField}
            />
            <MNFormInput className="user-info-inputs" {...zipCodeField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...emailField} />
            <MNFormInput className="user-info-inputs" {...contactNumberField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput
              className="user-info-inputs dateReg"
              {...registrationDateField}
            />
          </div>
        </div>
      </FormProvider>
      <IonLabel className="user-info-updated-date">{`Last updated: ${lastUpdateDate}`}</IonLabel>
      <MNButton className="user-info-save-btn" onClick={handleSubmit(onSubmit)} disabled>
        Save Changes
      </MNButton>
    </div>
  );
};

export default UserInfo;

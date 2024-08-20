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
  gender: string;
  dateOfBirth: string;
  height: string;
  weight: string;
  bmi: string;
  bloodPressure: string;
  bloodSugar: string;
  totalCholesterol: string;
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
    rules: {
      required: "This is required.",
    },
  };

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "",
    rules: {
      required: "This is required.",
    },
  };
  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    placeholder: "",
    rules: {
      required: "This is required.",
    },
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
  };

  const heightField: MNFormInputProps = {
    label: "Height",
    name: "height",
    type: "text",
    placeholder: "",
    showOptionalMarker: true,
  };

  const weightField: MNFormInputProps = {
    label: "Weight",
    name: "weight",
    type: "text",
    placeholder: "",
    showOptionalMarker: true,
  };

  const bmiField: MNFormInputProps = {
    label: "BMI",
    name: "bmi",
    type: "text",
    placeholder: "",
    showOptionalMarker: true,
  };

  const bloodPressureField: MNFormInputProps = {
    label: "Blood Pressure",
    name: "bloodPressure",
    type: "text",
    placeholder: "",
    showOptionalMarker: true,
  };

  const bloodSugarField: MNFormInputProps = {
    label: "Blood Sugar",
    name: "bloodSugar",
    type: "text",
    placeholder: "",
    showOptionalMarker: true,
  };

  const totalCholesterolField: MNFormInputProps = {
    label: "Total Cholesterol",
    name: "totalCholesterol",
    type: "text",
    placeholder: "",
    showOptionalMarker: true,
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
      <div className="user-form-ctnr">
        <FormProvider {...useFormMethods}>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...firstNameField} />
            <MNFormInput className="user-info-inputs" {...lastNameField} />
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
            <MNFormInput className="user-info-inputs" {...heightField} />
            <MNFormInput className="user-info-inputs" {...weightField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...bmiField} />
            <MNFormInput className="user-info-inputs" {...bloodPressureField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...bloodSugarField} />
            <MNFormInput
              className="user-info-inputs"
              {...totalCholesterolField}
            />
          </div>
        </FormProvider>
      </div>
      <IonLabel className="user-info-updated-date">{`Last updated: ${lastUpdateDate}`}</IonLabel>
      <MNButton className="user-info-save-btn" onClick={handleSubmit(onSubmit)}>
        Save Changes
      </MNButton>
    </div>
  );
};

export default UserInfo;

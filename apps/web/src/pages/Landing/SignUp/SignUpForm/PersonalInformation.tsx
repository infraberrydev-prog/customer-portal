import "./SignUpForm.scss";
import { IonLabel } from "@ionic/react";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNFormSelectInput } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";
import { MemberInfoFormProps } from "utils/forms/memberInfo";

const PersonalInformation = () => {
  const memberFormProps = MemberInfoFormProps();

  return (
    <div className="fields-container">
      <IonLabel className="field-title">Personal Information</IonLabel>

      <div className="field-row">
        <MNFormInput {...memberFormProps.firstNameField} />
        <MNFormInput {...memberFormProps.lastNameField} />
      </div>
      <div className="field-row">
        <MNFormInput {...memberFormProps.middleNameField} />
        <MNFormInput {...memberFormProps.extensionNameField} />
      </div>
      <div className="field-row">
        <MNFormSelectInput {...memberFormProps.genderField} />
        <MNFormDateInput 
          {...memberFormProps.dateOfBirthField as MNFormDateInputProps} 
          isFormComponent 
        />
      </div>
    </div>
  );
};

export default PersonalInformation;

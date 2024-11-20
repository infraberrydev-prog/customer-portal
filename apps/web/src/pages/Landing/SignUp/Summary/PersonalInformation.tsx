import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";

const PersonalInformation = () => {
  const [signUpFormValues] = useSignUpStore(
    (store) => [store.signUpFormValues],
    shallow
  );

  return (
    <>
      <div className="fields-container">
        <IonLabel className="field-title">Personal Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="First Name"
            value={signUpFormValues?.firstName ?? ""}
          />
          <TextValuePair
            text="Middle Name"
            value={signUpFormValues?.middleName ?? ""}
          />
          <TextValuePair
            text="Last Name"
            value={signUpFormValues?.lastName ?? ""}
          />
          <TextValuePair
            text="Suffix"
            value={signUpFormValues?.extensionName ?? ""}
          />
        </div>
      </div>
    </>
  );
};

export default PersonalInformation;

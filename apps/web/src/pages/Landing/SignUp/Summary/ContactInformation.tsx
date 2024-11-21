import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";

const ContactInformation = () => {
  const [signUpFormValues] = useSignUpStore(
    (store) => [store.signUpFormValues],
    shallow
  );

  return (
    <>
      <div className="fields-container">
        <IonLabel className="field-title">Contact Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="Street Address"
            value={signUpFormValues?.streetAddress ?? ""}
          />
          <TextValuePair
            text="Province"
            value={signUpFormValues?.province ?? ""}
          />
          <TextValuePair
            text="Municipality / City"
            value={signUpFormValues?.municipalityCity ?? ""}
          />
          <TextValuePair
            text="ZIP Code"
            value={signUpFormValues?.zipCode ?? ""}
          />
        </div>
        <div className="field-row">
          <TextValuePair
            text="Email Address"
            value={signUpFormValues?.emailAddress ?? ""}
            className="long-input"
          />
          <TextValuePair
            text="Contact Number"
            value={signUpFormValues?.contactNumber ?? ""}
            className="long-input"
          />
        </div>
      </div>

    </>
  );
};

export default ContactInformation;

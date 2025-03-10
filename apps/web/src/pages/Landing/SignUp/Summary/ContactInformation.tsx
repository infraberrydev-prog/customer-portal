import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import { useAuthStore } from "stores/global/auth";
import { iSearchSelectOptions } from "../../../../components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { iSelectOptions } from "../../../../components/forms/MNFormSelectInput/MNFormSelectInput";

const ContactInformation = () => {
  const [signUpFormValues] = useSignUpStore(
    (store) => [store.signUpFormValues],
    shallow
  );

  const { authUser } = useAuthStore(); // this is for from member registration (need authenticated)

  return (
    <>
      <div className="fields-container">
        <IonLabel className="field-title">Contact Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="Street Address"
            value={
              authUser
                ? authUser.address.currentAddress.streetAddress
                : signUpFormValues?.streetAddress ?? ""
            }
          />
          <TextValuePair
            text="Province"
            value={
              authUser
                ? authUser.address.currentAddress.province.description
                : signUpFormValues &&
                  typeof signUpFormValues.province === "object"
                ? (signUpFormValues?.province as iSearchSelectOptions).label
                : ""
            }
          />
          <TextValuePair
            text="Municipality / City"
            value={
              authUser
                ? authUser.address.currentAddress.cityMunicipality.description
                : signUpFormValues &&
                  typeof signUpFormValues.municipalityCity === "object"
                ? (signUpFormValues?.municipalityCity as iSelectOptions).label
                : ""
            }
          />
          <TextValuePair
            text="ZIP Code"
            value={
              authUser
                ? authUser.address.currentAddress.zipCode
                : signUpFormValues?.zipCode ?? ""
            }
          />
        </div>
        <div className="field-row">
          <TextValuePair
            text="Email Address"
            value={
              authUser
                ? authUser.profile.personal.email
                  ? authUser.profile.personal.email
                  : authUser.employmentInformation.workEmailAddress
                : signUpFormValues?.emailAddress ?? ""
            }
            className="longContact"
          />
          <TextValuePair
            text="Contact Number"
            value={
              authUser
                ? `+63${authUser.profile.personal.contactNumber}`
                : signUpFormValues?.contactNumber
                ? `+63${signUpFormValues?.contactNumber}`
                : ""
            }
            className="longContact"
          />
        </div>
      </div>
    </>
  );
};

export default ContactInformation;

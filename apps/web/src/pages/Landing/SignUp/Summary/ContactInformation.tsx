import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import { useAuthStore } from "stores/global/auth";
import { iSearchSelectOptions } from "../../../../components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";

const ContactInformation = () => {
  const [signUpFormValues] = useSignUpStore(
    (store) => [store.signUpFormValues],
    shallow
  );

  const { authUser } = useAuthStore(); // this is for from member registration (need authenticated)
  // static info from authenticated user kpp registration
  const contactInfo = {
    streetAddress: "42 Bel-Air",
    province: "Metro Manila",
    municipalityCity: "Taguig City",
    zipCode: "1227",
    emailAddress: "juandelacruz@gmail.com",
    contactNumber: "+639166178888",
  };

  console.log(
    "signUpFormValues ---- ContactInformation SUMMARY --- ",
    signUpFormValues
  );

  return (
    <>
      <div className="fields-container">
        <IonLabel className="field-title">Contact Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="Street Address"
            value={
              authUser
                ? contactInfo.streetAddress
                : signUpFormValues?.streetAddress ?? ""
            }
          />
          <TextValuePair
            text="Province"
            value={
              authUser
                ? contactInfo.municipalityCity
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
                ? contactInfo.municipalityCity
                : signUpFormValues &&
                  typeof signUpFormValues.municipalityCity === "object"
                ? (signUpFormValues?.municipalityCity as iSearchSelectOptions)
                    .label
                : ""
            }
          />
          <TextValuePair
            text="ZIP Code"
            value={
              authUser ? contactInfo.zipCode : signUpFormValues?.zipCode ?? ""
            }
          />
        </div>
        <div className="field-row">
          <TextValuePair
            text="Email Address"
            value={
              authUser
                ? contactInfo.emailAddress
                : signUpFormValues?.emailAddress ?? ""
            }
            className="long-input"
          />
          <TextValuePair
            text="Contact Number"
            value={
              authUser
                ? contactInfo.contactNumber
                : signUpFormValues?.contactNumber ?? ""
            }
            className="long-input"
          />
        </div>
      </div>
    </>
  );
};

export default ContactInformation;

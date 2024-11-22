import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import { useAuthStore } from "stores/global/auth";

const PersonalInformation = () => {
  const [signUpFormValues] = useSignUpStore(
    (store) => [store.signUpFormValues],
    shallow
  );
  const { authUser } = useAuthStore(); // this is for from member registration (need authenticated)
  // static info from authenticated user kpp registration
  const personalInfo = {
    firstName: "Juan",
    middleName: "Santos",
    lastName: "Dela Cruz",
    extensionName: "",
    gender: "Male",
    dateOfBirth: "10/09/1991",
  };
  return (
    <>
      <div className="fields-container">
        <IonLabel className="field-title">Personal Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="First Name"
            value={
              authUser
                ? personalInfo.firstName
                : signUpFormValues?.firstName ?? ""
            }
          />
          <TextValuePair
            text="Middle Name"
            value={
              authUser
                ? personalInfo.middleName
                : signUpFormValues?.middleName ?? ""
            }
          />
          <TextValuePair
            text="Last Name"
            value={
              authUser
                ? personalInfo.lastName
                : signUpFormValues?.lastName ?? ""
            }
          />
          <TextValuePair
            text="Suffix"
            value={
              authUser
                ? personalInfo.extensionName
                : signUpFormValues?.extensionName ?? ""
            }
          />
        </div>
        {authUser && (
          <div className="field-row">
            <TextValuePair
              text="Suffix"
              value={
                personalInfo.gender ?? ""
              }
            />
            <TextValuePair
              text="Suffix"
              value={
                personalInfo.dateOfBirth ?? ""
              }
            />
          </div>
        )}
      </div>
    </>
  );
};

export default PersonalInformation;

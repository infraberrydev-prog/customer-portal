import { IonLabel } from "@ionic/react";
import dayjs from "dayjs";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import { useAuthStore } from "stores/global/auth";
import { GENDER_MAP } from "../../../../types/Global/constants";

const PersonalInformation = () => {
  const [signUpFormValues] = useSignUpStore(
    (store) => [store.signUpFormValues],
    shallow
  );
  const { authUser } = useAuthStore(); // this is for from member registration (need authenticated)
  return (
    <>
      <div className="fields-container">
        <IonLabel className="field-title">Personal Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="First Name"
            value={
              authUser
                ? authUser.userDetails.firstName
                : signUpFormValues?.firstName ?? ""
            }
          />
          <TextValuePair
            text="Middle Name"
            value={
              authUser
                ? authUser.userDetails.middleName
                : signUpFormValues?.middleName ?? ""
            }
          />
          <TextValuePair
            text="Last Name"
            value={
              authUser
                ? authUser.userDetails.lastName
                : signUpFormValues?.lastName ?? ""
            }
          />
          <TextValuePair
            text="Suffix"
            value={
              authUser
                ? authUser.userDetails.suffix
                : signUpFormValues?.extensionName ?? ""
            }
          />
        </div>
        {authUser && (
          <div className="field-row">
            <TextValuePair
              text="Gender"
              value={
                GENDER_MAP[
                  authUser
                    ? authUser.userDetails.gender
                    : signUpFormValues &&
                      signUpFormValues.gender &&
                      typeof signUpFormValues.gender === "object"
                    ? (signUpFormValues?.gender.value as string)
                    : ""
                ]
              }
            />
            <TextValuePair
              text="Birth Date"
              value={dayjs(
                authUser
                  ? authUser.userDetails.birthDate
                  : signUpFormValues?.dateOfBirth ?? ""
              )
                .format("MM-DD-YYYY")
                .toString()}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default PersonalInformation;

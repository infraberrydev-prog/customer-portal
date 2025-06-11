import { IonLabel } from "@ionic/react";
import dayjs from "dayjs";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import { useAuthStore } from "stores/global/auth";
import { GENDER_MAP, GenderType } from "../../../../types/Global/constants";
import { formatToTitleCase, formatToTitleCaseExtensionName } from "utils/lib/common";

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
              formatToTitleCase(authUser
                ? authUser.profile.personal.firstName
                : signUpFormValues?.firstName ?? "")
            }
          />
          <TextValuePair
            text="Middle Name"
            value={
              formatToTitleCase(authUser
                ? authUser.profile.personal.middleName ?? ""
                : signUpFormValues?.middleName ?? "")
            }
          />
          <TextValuePair
            text="Last Name"
            value={
              formatToTitleCase(authUser
                ? authUser.profile.personal.lastName
                : signUpFormValues?.lastName ?? "")
            }
          />
          <TextValuePair
            text="Suffix"
            value={
              formatToTitleCaseExtensionName(authUser
                ? authUser.profile.personal.suffix ?? ""
                : signUpFormValues?.extensionName ?? "")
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
                    ? (authUser.profile.personal.gender.code as GenderType)
                    : signUpFormValues &&
                      signUpFormValues.gender &&
                      typeof signUpFormValues.gender === "object"
                    ? (signUpFormValues?.gender.value as GenderType)
                    : "M" // Note: "O" or "Others" has been removed. Fallback to "M" if no valid gender is found
                ]
              }
            />
            <TextValuePair
              text="Birth Date"
              value={dayjs(
                authUser
                  ? authUser.profile.personal.dateOfBirth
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

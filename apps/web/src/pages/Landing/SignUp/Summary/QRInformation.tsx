import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import QRCode from "react-qr-code";
import dayjs from "dayjs";
import { GENDER_MAP, GenderType } from "../../../../types/Global/constants";
import { useAuthStore } from "../../../../stores/global/auth";
import { formatToTitleCase } from "utils/lib/common";

const QRInformation = () => {
  const [
    signUpFormValues,
    kppFormValues,
    // successKonsulta
  ] = useSignUpStore(
    (store) => [
      store.signUpFormValues,
      store.kppFormValues,
      // store.successKonsulta,
    ],
    shallow
  );

  const [authUser] = useAuthStore((store) => [store.authUser], shallow);
  return (
    <>
      <div className="fields-container box">
        <div className="qr-personal-info">
          <div className="field-qr-container">
            <QRCode
              value={
                "https://memberinquiry.philhealth.gov.ph/member/"
                // authUser && userKppProfile && userKppProfile.beneficiary_id
                //   ? userKppProfile.beneficiary_id.toString()
                //   : successKonsulta && successKonsulta.beneficiary_id
                //   ? successKonsulta.beneficiary_id.toString()
                //   : "0"
              }
              className="summary-qr-code"
              size={100}
              style={{ height: "auto", maxWidth: "100%", width: "100%" }}
              viewBox={`0 0 100 100`}
            />
          </div>
          <div className="field-info">
            <IonLabel className="field-title-qr-name">{`${
              authUser && authUser.profile.personal
                ? `${formatToTitleCase(authUser.profile.personal.lastName)}, 
                   ${formatToTitleCase(authUser.profile.personal.firstName)}`
                : `${formatToTitleCase(signUpFormValues?.lastName)}, 
                   ${formatToTitleCase(signUpFormValues?.firstName)}`
            }`}</IonLabel>
            <div className="field-row top-details">
              <TextValuePair
                text="Gender"
                className="col1"
                value={
                  authUser && authUser.profile.personal
                    ? GENDER_MAP[authUser.profile.personal.gender.code]
                    : signUpFormValues &&
                      signUpFormValues.gender &&
                      typeof signUpFormValues.gender === "object"
                    ? GENDER_MAP[signUpFormValues?.gender.value as GenderType]
                    : GENDER_MAP["M"] // Note: "O" or "Others" has been removed. Fallback to "M" if no valid gender is found
                }
              />
              <TextValuePair
                text="Date of Birth"
                className="col2"
                value={
                  authUser && authUser.profile.personal
                    ? dayjs(authUser.profile.personal.dateOfBirth)
                        .format("MM-DD-YYYY")
                        .toString()
                    : dayjs(signUpFormValues?.dateOfBirth)
                        .format("MM-DD-YYYY")
                        .toString() ?? ""
                }
              />
              <TextValuePair
                text="PhilHealth Number"
                value={kppFormValues?.philHealthId ?? ""}
              />
            </div>
            <div className="field-row">
              <TextValuePair
                text="Konsulta ID Number"
                value="-"
                className="col1"
                // todo: dash for now should check the api to validate
                // value={
                //   authUser && userKppProfile && userKppProfile.beneficiary_id
                //     ? userKppProfile.beneficiary_id.toString()
                //     : successKonsulta && successKonsulta.beneficiary_id
                //     ? successKonsulta.beneficiary_id.toString()
                //     : "0"
                // }
              />
              <TextValuePair
                text="Konsulta Package Provider"
                className="providerName"
                value="-"
                // todo: dash for now should check the api to validate
                // value={
                //   (kppFormValues?.firstPackage &&
                //   typeof kppFormValues?.firstPackage === "object"
                //     ? kppFormValues?.firstPackage.label
                //     : "") as string
                // }
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QRInformation;

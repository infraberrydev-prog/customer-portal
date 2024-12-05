import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import QRCode from "react-qr-code";
import dayjs from "dayjs";
import { GENDER_MAP } from "../../../../types/Global/constants";

const QRInformation = () => {
  const [signUpFormValues, kppFormValues, successKonsulta] = useSignUpStore(
    (store) => [
      store.signUpFormValues,
      store.kppFormValues,
      store.successKonsulta,
    ],
    shallow
  );

  return (
    <>
      <div className="fields-container box">
        <div className="qr-personal-info">
          <div className="field-qr-container">
            <QRCode
              value={
                successKonsulta && successKonsulta.beneficiary_id
                  ? successKonsulta.beneficiary_id.toString()
                  : "0"
              }
              className="summary-qr-code"
              size={256}
              style={{ height: "auto", maxWidth: "100%", width: "100%" }}
              viewBox={`0 0 256 256`}
            />
          </div>
          <div className="field-info">
            <IonLabel className="field-title">{`${signUpFormValues?.lastName}, ${signUpFormValues?.firstName}`}</IonLabel>
            <div className="field-row">
              <TextValuePair
                text="Gender"
                value={GENDER_MAP[signUpFormValues?.gender ?? ""] ?? ""}
              />
              <TextValuePair
                text="Date of Birth"
                value={
                  dayjs(signUpFormValues?.dateOfBirth)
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
                value={
                  successKonsulta && successKonsulta.beneficiary_id
                    ? successKonsulta.beneficiary_id.toString()
                    : "0"
                }
              />
              <TextValuePair
                text="Konsulta Package Provider"
                value={
                  (kppFormValues?.firstPackage &&
                  typeof kppFormValues?.firstPackage === "object"
                    ? kppFormValues?.firstPackage.label
                    : "") as string
                }
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QRInformation;

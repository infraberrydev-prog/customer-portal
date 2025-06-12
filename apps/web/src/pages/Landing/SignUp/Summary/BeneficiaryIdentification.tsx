import React from "react";
import { IonLabel } from "@ionic/react";
import "./Summary.scss";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { TextValuePair } from "./Summary";
import { isEmpty } from "lodash";
import {
  KPP_MEMBER_TYPE_CONFIG,
  KPP_REGISTRATION_TYPE_CONFIG,
  KppMemberType,
  MEMBER_TYPE_MAP,
  REGISTRATION_TYPE_MAP,
} from "../../../../types/Global/constants";
import { KppRegistrationType } from "../../../../types/User/users";
import { formatToTitleCase, formatToTitleCaseExtensionName } from "utils/lib/common";

const BeneficiaryIdentification = () => {
  const [kppFormValues, isSuccess] = useSignUpStore(
    (store) => [store.kppFormValues, store.isSuccess],
    shallow
  );

  return (
    <>
      <div className="fields-container">
        <IonLabel className="field-title">Beneficiary Identification</IonLabel>
        {!isSuccess && (
          <div className="field-row">
            <TextValuePair
              text="PhilHealth Identification Number"
              value={kppFormValues?.philHealthId ?? ""}
            />
          </div>
        )}

        <div className="field-row">
          <TextValuePair
            text="Membership Type"
            value={
              MEMBER_TYPE_MAP[kppFormValues?.memberType as KppMemberType] ?? ""
            }
          />
        </div>
        <div className="field-row">
          <TextValuePair
            text="Registration Type"
            className="genericLong"
            value={
              REGISTRATION_TYPE_MAP[
                kppFormValues?.registrationType as KppRegistrationType
              ] ?? ""
            }
          />
        </div>

        {kppFormValues?.registrationType ===
          KPP_REGISTRATION_TYPE_CONFIG.TRANSFER.id && (
          <div className="field-row">
            <TextValuePair
              text="Previous Konsulta Package Provider (KPP)"
              className="providerNameLong"
              value={
                (kppFormValues?.previousPackage &&
                typeof kppFormValues?.previousPackage === "object"
                  ? kppFormValues?.previousPackage.label
                  : "") as string
              }
            />
          </div>
        )}
        <div className="field-row">
          <TextValuePair
            text="1st Choice of Konsulta Package Provider (KPP)"
            className="providerName"
            value={
              (kppFormValues?.firstPackage &&
              typeof kppFormValues?.firstPackage === "object"
                ? kppFormValues?.firstPackage.label
                : "") as string
            }
          />
          <TextValuePair
            text="2nd Choice of Konsulta Package Provider (KPP)"
            className="providerName"
            value={
              (kppFormValues?.secondPackage &&
              typeof kppFormValues?.secondPackage === "object"
                ? kppFormValues?.secondPackage.label
                : "") as string
            }
          />
        </div>
      </div>
      {kppFormValues?.memberType === KPP_MEMBER_TYPE_CONFIG.MEMBER.id && (
        <div className="fields-container summary-dependent">
          {!isEmpty(kppFormValues?.dependents) && (
            <IonLabel className="field-title">
              Minor Dependents Declaration
            </IonLabel>
          )}
          {kppFormValues?.dependents?.map((dependent, index) => (
            <React.Fragment key={index}>
              <IonLabel className="pair text">Dependent {index + 1}</IonLabel>
              <div className="field-row">
                <TextValuePair
                  text="First Name"
                  value={formatToTitleCase(dependent?.firstName) ?? ""}
                />
                <TextValuePair
                  text="Middle Name"
                  value={formatToTitleCase(dependent?.middleName) ?? ""}
                />
                <TextValuePair
                  text="Last Name"
                  value={formatToTitleCase(dependent?.lastName) ?? ""}
                />
                <TextValuePair
                  text="Extension / Suffix"
                  value={formatToTitleCaseExtensionName(dependent?.extensionName) ?? ""}
                />
              </div>
              <div className="field-row">
                <TextValuePair
                  text="1st Choice of Konsulta Package Provider (KPP)"
                  className="providerName"
                  value={
                    (dependent?.firstPackage &&
                    typeof dependent?.firstPackage === "object"
                      ? dependent?.firstPackage.label
                      : "") as string
                  }
                />
                <TextValuePair
                  text="2nd Choice of Konsulta Package Provider (KPP)"
                  className="providerName"
                  value={
                    (dependent?.secondPackage &&
                    typeof dependent?.secondPackage === "object"
                      ? dependent?.secondPackage.label
                      : "") as string
                  }
                />
              </div>
            </React.Fragment>
          ))}
        </div>
      )}
    </>
  );
};

export default BeneficiaryIdentification;

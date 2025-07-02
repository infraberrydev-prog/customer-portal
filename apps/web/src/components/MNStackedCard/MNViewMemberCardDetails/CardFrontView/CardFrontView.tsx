import { IonImg, IonLabel } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
import "./CardFrontView.scss";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { useAuthStore } from "stores/global/auth";
// import { QRCode } from "react-qrcode-logo";
import ROUTES_URL from "routes/constants/routes";
import Logo from "assets/logo.svg";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "../../../../types/Global/constants";
import PersonalInfo from "./PersonalInfo";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { QRCodeSVG } from "qrcode.react";
import { formatToTitleCase } from "utils/lib/common";

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({ data }: { data: MemberDataForm }) => {
  const { authUser } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();
  const { isOona } = useSubdomainStore();
  console.log("authUser: ", authUser);
  return (
    <>
      <div className="mn-vmc-details-body">
        <div className="mn-vmc-qr-card">
          {/* <QRCode
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", data.id)}`}
            logoImage={Logo}
            logoWidth={50}
            logoHeight={10}
            logoPadding={2}
          /> */}
          {/* currently import {QRCode} from "react-qrcode-logo" is not working changed it to QRCodeSVG */}
          <QRCodeSVG
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", data.id)}`}
            imageSettings={{ src: Logo, height: 10, width: 50, excavate: true }}
            size={200}
          ></QRCodeSVG>
        </div>
        {data.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
        !isEmpty(authUser?.employmentInformation) ? (
          <PersonalInfo />
        ) : data.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.L.id ? (
          <PersonalInfo />
        ) : (
          <>
            <IonLabel className="mn-vmc-details-title">
              Member Information
            </IonLabel>
            <div className="mn-flex fields">
              <div className="col-6">
                <KeyValuePair
                  keyText="Gender"
                  value={memberAccountDetails?.gender || "--"}
                />
              </div>
              <div className="col-6">
                <KeyValuePair
                  keyText="Date of Birth"
                  value={
                    memberAccountDetails?.dateOfBirth.toUpperCase() || "--"
                  }
                />
              </div>
            </div>
            <div className="verification-cntr">
              {!isEmpty(memberAccountDetails?.signature) && !isOona && (
                <div className="e-signature-cntr">
                  <IonImg
                    className="e-sign-photo"
                    src={memberAccountDetails?.signature}
                  />
                  <div className="e-sign-label">E-signature of Member</div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      {memberAccountDetails &&
        isEmpty(authUser?.employmentInformation) &&
        authUser?.account.type.code !== MEMBER_ACCOUNT_TYPE_CONFIG.L.id && (
          <div className="mn-vmc-details-body">
            <IonLabel className="mn-vmc-details-title">
              Benefits Information
            </IonLabel>
            {isOona ? (
              <>
                <div className="mn-flex wrap fields">
                  <KeyValuePair
                    keyText={"Policy Number"}
                    value={
                      memberAccountDetails?.policyNumber?.toString() || "--"
                    }
                  />
                </div>
                <div className="mn-flex fields">
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Coverage Start Date"
                      value={
                        memberAccountDetails?.coverageStartDate.toUpperCase() ||
                        "--"
                      }
                    />
                  </div>
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Coverage End Date"
                      value={
                        memberAccountDetails?.coverageEndDate.toUpperCase() ||
                        "--"
                      }
                    />
                  </div>
                </div>
                <div className="mn-flex wrap fields">
                  <KeyValuePair
                    keyText={"Plan"}
                    value={memberAccountDetails?.plan?.description || "--"}
                    // value={"OONA GLOBAL SHIELD PLATINUM"}
                  />
                </div>
                <div className="mn-flex wrap fields">
                  <KeyValuePair
                    keyText={"Add-On"}
                    value={formatToTitleCase(memberAccountDetails?.plan?.addOn) || "-"}
                    // value={"Personal Accident, Dental Reimbursement, Optical Reimbursement"}
                  />
                </div>
                <div className="mn-flex fields">
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Account Type"
                      value={
                        memberAccountDetails?.accountType === "Primary"
                          ? "Principal"
                          : memberAccountDetails?.accountType
                      }
                    />
                  </div>
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Maximum Coverage Limit"
                      value={
                        memberAccountDetails?.maxCoverageLimit
                          ? `${
                              memberAccountDetails?.maxCoverageLimit.toString() ??
                              ""
                            }`
                          : "-"
                      }
                    />
                  </div>
                  {/* {memberAccountDetails?.accountType === "Dependent" && (
                    <div className="col-6">
                      <KeyValuePair
                        keyText="Relationship"
                        className="no-ellipsis"
                        value={memberAccountDetails?.relationship || "--"}
                      />
                    </div>
                  )} */}
                </div>
                <div className="mn-flex fields">
                  {memberAccountDetails &&
                  memberAccountDetails.accountType === "Dependent" ? (
                    <>
                      <div className={"col-6"}>
                        <KeyValuePair
                          keyText="Principal Account"
                          className="no-ellipsis"
                          value={
                            formatToTitleCase(
                              memberAccountDetails?.principalName
                            ) || "--"
                          }
                        />
                      </div>
                      <div className="col-6">
                        <KeyValuePair
                          keyText="Relationship"
                          className="no-ellipsis"
                          value={memberAccountDetails?.relationship || "--"}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="col-12">
                        <IonLabel className="dependents-label">
                          Dependents
                        </IonLabel>
                        {!isEmpty(memberAccountDetails?.dependentNames) ? (
                          <>
                            {memberAccountDetails?.dependentNames.map(
                              (name, index) => (
                                <KeyValuePair
                                  keyText=""
                                  value={formatToTitleCase(name) || "--"}
                                  key={index}
                                />
                              )
                            )}
                          </>
                        ) : (
                          <div>-</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="mn-flex wrap fields">
                  <KeyValuePair
                    keyText={isOona ? "Policy Number" : "Account Number"}
                    value={
                      memberAccountDetails?.accountNumber?.toString() || "--"
                    }
                  />
                </div>
                <div className="mn-flex fields">
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Coverage Start Date"
                      value={
                        memberAccountDetails?.coverageStartDate.toUpperCase() ||
                        "--"
                      }
                    />
                  </div>
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Coverage End Date"
                      value={
                        memberAccountDetails?.coverageEndDate.toUpperCase() ||
                        "--"
                      }
                    />
                  </div>
                </div>
                <div className="mn-flex fields">
                  <div className="col-6">
                    <KeyValuePair
                      keyText={isOona ? "Plan" : "Plan Type"}
                      value={memberAccountDetails?.plan?.description || "--"}
                    />
                  </div>
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Maximum Coverage Limit"
                      value={
                        memberAccountDetails?.maxCoverageLimit
                          ? `${
                              memberAccountDetails?.maxCoverageLimit.toString() ??
                              ""
                            }`
                          : "--"
                      }
                    />
                  </div>
                </div>
                <div className="mn-flex fields">
                  <div className="col-6">
                    <KeyValuePair
                      keyText="Account Type"
                      value={memberAccountDetails?.accountType}
                    />
                  </div>
                  {!isOona && (
                    <div className="col-6">
                      <KeyValuePair
                        keyText="Organization Name"
                        className="no-ellipsis"
                        value={authUser?.account.name || "--"}
                      />
                    </div>
                  )}
                  {isOona &&
                    memberAccountDetails?.accountType === "Dependent" && (
                      <div className="col-6">
                        <KeyValuePair
                          keyText="Relationship"
                          className="no-ellipsis"
                          value={memberAccountDetails?.relationship || "--"}
                        />
                      </div>
                    )}
                </div>
                <div className="mn-flex fields">
                  {memberAccountDetails &&
                  memberAccountDetails.accountType === "Dependent" ? (
                    <>
                      <div className={isOona ? "col-12" : "col-6"}>
                        <KeyValuePair
                          keyText="Principal Account"
                          className="no-ellipsis"
                          value={
                            formatToTitleCase(
                              memberAccountDetails?.principalName
                            ) || "--"
                          }
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="col-12">
                        <IonLabel className="dependents-label">
                          Dependents
                        </IonLabel>
                        {!isEmpty(memberAccountDetails?.dependentNames) ? (
                          <>
                            {memberAccountDetails?.dependentNames.map(
                              (name, index) => (
                                <KeyValuePair
                                  keyText=""
                                  value={formatToTitleCase(name) || "--"}
                                  key={index}
                                />
                              )
                            )}
                          </>
                        ) : (
                          <div>--</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        )}
    </>
  );
};

export default CardFrontView;

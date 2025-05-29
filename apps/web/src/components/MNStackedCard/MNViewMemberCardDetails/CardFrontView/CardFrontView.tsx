import { IonImg, IonLabel } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
import "./CardFrontView.scss";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { useAuthStore } from "stores/global/auth";
import { QRCode } from "react-qrcode-logo";
import ROUTES_URL from "routes/constants/routes";
import Logo from "assets/logo.svg";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { formatCurrency } from "../../../../utils/lib/common";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "../../../../types/Global/constants";
import { formatContactNumber } from "../../../../utils/global";

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({ data }: { data: MemberDataForm }) => {
  const { authUser } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();
  return (
    <>
      <div className="mn-vmc-details-body">
        <div className="mn-vmc-qr-card">
          <QRCode
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", data.id)}`}
            logoImage={Logo}
            logoWidth={50}
            logoHeight={10}
            logoPadding={2}
          />
        </div>
        {data.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
        !isEmpty(authUser?.employmentInformation) ? (
          <>
            <IonLabel className="mn-vmc-details-title">
              Personal Information
            </IonLabel>
            <div className="mn-flex fields">
              <div className="col-6">
                <KeyValuePair
                  keyText="Gender"
                  value={memberAccountDetails?.gender || "-"}
                />
              </div>
              <div className="col-6">
                <KeyValuePair
                  keyText="Date of Birth"
                  value={memberAccountDetails?.dateOfBirth || "-"}
                />
              </div>
            </div>

            <div className="mn-flex wrap fields">
              <KeyValuePair
                className="no-ellipsis"
                keyText="Street Address"
                value={authUser?.address?.currentAddress?.streetAddress || "-"}
              />
            </div>

            <div className="mn-flex fields">
              <div className="col-6">
                <KeyValuePair
                  className="no-ellipsis"
                  keyText="Barangay"
                  value={
                    authUser?.address?.currentAddress?.barangay?.description ||
                    "-"
                  }
                />
              </div>
              <div className="col-6">
                <KeyValuePair
                  className="no-ellipsis"
                  keyText="Municipality / City"
                  value={
                    authUser?.address?.currentAddress?.cityMunicipality
                      ?.description || "-"
                  }
                />
              </div>
            </div>

            <div className="mn-flex fields">
              <div className="col-6">
                <KeyValuePair
                  className="no-ellipsis"
                  keyText="Province"
                  value={
                    authUser?.address?.currentAddress?.province?.description ||
                    "-"
                  }
                />
              </div>
              <div className="col-6">
                <KeyValuePair
                  className="no-ellipsis"
                  keyText="Zip Code"
                  value={authUser?.address?.currentAddress?.zipCode || "-"}
                />
              </div>
            </div>

            <div className="mn-flex wrap fields">
              <KeyValuePair
                className="no-ellipsis fields"
                keyText="Email Address"
                value={authUser?.profile?.personal?.email || "-"}
              />
            </div>
            <div className="mn-flex wrap fields">
              <KeyValuePair
                className="no-ellipsis"
                keyText="Mobile Number"
                value={
                  formatContactNumber(
                    String(authUser?.profile?.personal?.contactNumber) ?? ""
                  ) ?? "-"
                }
              />
            </div>

            <div className="verification-cntr">
              {!isEmpty(memberAccountDetails?.signature) && (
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
              {!isEmpty(memberAccountDetails?.signature) && (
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
      {memberAccountDetails && isEmpty(authUser?.employmentInformation) && (
        <div className="mn-vmc-details-body">
          <IonLabel className="mn-vmc-details-title">
            Benefits Information
          </IonLabel>
          <div className="mn-flex wrap fields">
            <KeyValuePair
              keyText="Account Number"
              value={memberAccountDetails?.account_number?.toString() || "--"}
            />
          </div>

          <div className="mn-flex fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Coverage Start Date"
                value={
                  memberAccountDetails?.coverage_start_date.toUpperCase() ||
                  "--"
                }
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Coverage End Date"
                value={
                  memberAccountDetails?.coverage_end_date.toUpperCase() || "--"
                }
              />
            </div>
          </div>

          <div className="mn-flex fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Plan Type"
                value={memberAccountDetails?.plan_type || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Maximum Coverage Limit"
                value={
                  memberAccountDetails?.max_coverage_limit
                    ? `${formatCurrency(
                        memberAccountDetails?.max_coverage_limit.toString() ??
                          ""
                      )}`
                    : "--"
                }
              />
            </div>
          </div>

          <div className="mn-flex fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Account Type"
                value={memberAccountDetails?.account_type || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Organization Name"
                className="no-ellipsis"
                value={authUser?.account.name || "--"}
              />
            </div>
          </div>
          <div className="mn-flex fields">
            <div className="col-6">
              <IonLabel className="dependents-label">Dependents</IonLabel>
              {!isEmpty(memberAccountDetails?.dependent_names) ? (
                <>
                  {memberAccountDetails?.dependent_names.map((name, index) => (
                    <KeyValuePair keyText="" value={`${name}`} key={index} />
                  ))}
                </>
              ) : (
                <div>--</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CardFrontView;

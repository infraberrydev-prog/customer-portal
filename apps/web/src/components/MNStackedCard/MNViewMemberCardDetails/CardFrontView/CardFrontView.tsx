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

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({ data }: { data: MemberDataForm }) => {
  const { authUser } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();
  //const memberData = useMemberData();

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
        <IonLabel className="mn-vmc-details-title">Member Information</IonLabel>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Gender"
              value={memberAccountDetails?.gender || "--"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Date of Birth"
              value={memberAccountDetails?.dateOfBirth || "--"}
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
      </div>
      {/* {authUser && authUser.employmentInformation && (
        <div className="mn-vmc-details-body">
          <IonLabel className="mn-vmc-details-title">
            Employment Information
          </IonLabel>
          <div className="mn-flex wrap fields">
            <KeyValuePair
              keyText="Account Number"
              value={memberAccountDetails?.account_number?.toString() || "--"}
            />
          </div>

          <div className="mn-flex wrap fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Coverage Start Date"
                value={memberAccountDetails?.coverage_start_date || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Coverage End Date"
                value={memberAccountDetails?.coverage_end_date || "--"}
              />
            </div>
          </div>

          <div className="mn-flex wrap fields">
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

          <div className="mn-flex wrap fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Account Type"
                value={memberAccountDetails?.account_type || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Hire Date"
                value={authUser?.employmentInformation?.dateHired || "--"}
              />
            </div>
          </div>
          <div className="mn-flex wrap fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Organization Name"
                value={authUser?.account.name || "--"}
              />
            </div>
          </div>
          <div className="mn-flex wrap fields">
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
      )} */}
      {memberAccountDetails && (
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

          <div className="mn-flex wrap fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Coverage Start Date"
                value={memberAccountDetails?.coverage_start_date || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Coverage End Date"
                value={memberAccountDetails?.coverage_end_date || "--"}
              />
            </div>
          </div>

          <div className="mn-flex wrap fields">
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

          <div className="mn-flex wrap fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Account Type"
                value={memberAccountDetails?.account_type || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Hire Date"
                value={authUser?.employmentInformation?.dateHired || "--"}
              />
            </div>
          </div>
          <div className="mn-flex wrap fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Organization Name"
                value={authUser?.account.name || "--"}
              />
            </div>
          </div>
          <div className="mn-flex wrap fields">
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

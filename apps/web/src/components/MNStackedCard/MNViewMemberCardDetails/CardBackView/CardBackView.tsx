import { IonImg, IonLabel } from "@ionic/react";
import "./CardBackView.scss";
//import eSignature from "assets/genericPNG/e-sign-back.png";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { useAuthStore } from "stores/global/auth";
import { MemberDataForm, useMemberData } from "../../../../pages/InApp/Home/EmployeeView/MemberCard/provider";
import { formatContactNumber } from "../../../../utils/global";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "types/Global/constants";
import { isEmpty } from "lodash";

const CardBackView = () => {
  const { authUser } = useAuthStore();
  const memberData = useMemberData() as MemberDataForm;

  return (
    <>
      {memberData?.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.C.id && (
        <div className="mn-vmc-details-body">
          <IonLabel className="mn-vmc-details-title">
            Employment Information
          </IonLabel>

          <div className="mn-flex fields">
            <div className="col-6">
              <KeyValuePair
                keyText="Employee Number"
                className="no-ellipsis"
                value={memberData?.employeeNumber || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Position"
                className="no-ellipsis"
                value={memberData?.employeePosition || "--"}
              />
            </div>
          </div>
          <div className="mn-flex wrap fields">
            <KeyValuePair
              className="no-ellipsis"
              keyText="Hire Date"
              value={memberData?.dateHired.toUpperCase() || "--"}
            />
          </div>
          <div className="mn-flex wrap fields">
            <KeyValuePair
              keyText="Organization Contact Number"
              value={formatContactNumber(memberData?.orgContactNumber) || "--"}
            />
          </div>

          <div className="backcard-address-container mn-flex wrap fields">
            <KeyValuePair
              className="backcard-address no-ellipsis"
              keyText="Organization Address"
              value={memberData?.orgAddress || "--"}
            />
          </div>

          <div className="sign-back-cntr">
            <div className="e-signature-cntr">
              <div className="e-sign-label">Authorized Signatory</div>
              {!isEmpty(memberData.authorizedESig) && (
                <IonImg
                  className="e-sign-back-photo"
                  src={memberData.authorizedESig}
                />
              )}
            </div>
            {!isEmpty(memberData.authorizedESig) ? (
              <IonLabel className="e-sign-name">
                {memberData.authorizedSignatory}
              </IonLabel>
            ) : (
              "-"
            )}
          </div>
        </div>
      )}
      {authUser &&
        authUser.emergencyContact &&
        !isEmpty(memberData.emergencyMobileNumber) && (
          <div className="mn-vmc-details-body">
            <IonLabel className="vmc-details-title">
              In case of emergency, please notify:
            </IonLabel>

            <div className="mn-flex wrap fields">
              <KeyValuePair
                keyText="Full Name"
                value={memberData.emergencyName || "--"}
              />
            </div>

            <div className="backcard-address-container mn-flex wrap fields">
              <KeyValuePair
                keyText="Address"
                className="backcard-address no-ellipsis"
                value={memberData.emergencyAddress}
              />
            </div>

            <div className="mn-flex wrap fields">
              <KeyValuePair
                keyText="Mobile Number"
                value={
                  memberData && !isEmpty(memberData.emergencyMobileNumber)
                    ? formatContactNumber(
                        memberData.emergencyMobileNumber ?? ""
                      ) ?? "-"
                    : "-"
                }
              />
            </div>
          </div>
        )}
    </>
  );
};

export default CardBackView;

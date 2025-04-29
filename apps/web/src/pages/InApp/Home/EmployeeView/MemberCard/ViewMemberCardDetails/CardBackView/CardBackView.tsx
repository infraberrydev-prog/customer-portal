import { IonImg, IonLabel } from "@ionic/react";
import "./CardBackView.scss";
//import eSignature from "assets/genericPNG/e-sign-back.png";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
//import { useAuthStore } from "stores/global/auth";
import { useMemberData } from "../../provider";
import { formatContactNumber } from "../../../../../../../utils/global";
import { isEmpty } from "lodash";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "types/Global/constants";

const CardBackView = () => {
  //const { authUser } = useAuthStore();
  const memberData = useMemberData();

  return (
    <>
      {memberData?.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.C.id && (
        <div className="vmc-details-body large-margin-top">
          <IonLabel className="vmc-details-title">
            Employment Information
          </IonLabel>
          <div className="cf-fields mn-flex wrap">
            <div className="col-6">
              <KeyValuePair
                keyText="Employee Number"
                value={memberData.employeeNumber}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Position"
                value={memberData.employeePosition}
              />
            </div>
          </div>
          <div className="cf-fields mn-flex wrap">
            <KeyValuePair keyText="Hire Date" value={memberData.dateHired} />
          </div>
          <div className="cf-fields mn-flex wrap">
            <KeyValuePair
              keyText="Organization Contact Number"
              value={String(formatContactNumber(memberData.orgContactNumber))}
            />
          </div>
          <div className="cf-fields mn-flex wrap">
            <KeyValuePair
              className="no-ellipsis"
              keyText="Organization Address"
              value={memberData.orgAddress}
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
      <div className="vmc-details-body">
        <IonLabel className="vmc-details-title">
          In case of emergency, please notify:
        </IonLabel>
        <div className="cf-fields mn-flex wrap">
          <KeyValuePair keyText="Full Name" value={memberData.emergencyName} />
        </div>
        <div className="cf-fields mn-flex wrap">
          <KeyValuePair
            keyText="Address"
            className="no-ellipsis"
            value={memberData.emergencyAddress}
          />
        </div>
        <div className="cf-fields mn-flex wrap">
          <KeyValuePair
            keyText="Mobile Number"
            value={memberData.emergencyMobileNumber}
          />
        </div>
      </div>
    </>
  );
};

export default CardBackView;

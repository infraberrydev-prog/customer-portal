import "./CardBackView.scss";
import { IonImg, IonLabel } from "@ionic/react";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { formatContactNumber, useBreakpoint } from "utils/global";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "types/Global/constants";
import { isEmpty } from "lodash";

const CardBackView = ({ data }: { data: MemberDataForm }) => {
  const breakpoint = useBreakpoint();

  if (breakpoint !== "mobile") {
    return (
      <div className={`mn-vmc-back-view ${breakpoint}`}>
        {data.employmentType != MEMBER_ACCOUNT_TYPE_CONFIG.C.id && (
          <div className="mn-vmc-details-body">
            <IonLabel className="mn-vmc-details-title">
              Employment Information
            </IonLabel>
  
            <div className="mn-flex fields">
              <div className="col-6">
                <KeyValuePair
                  keyText="Employee Number"
                  className="no-ellipsis"
                  value={data?.employeeNumber || "-"}
                />
              </div>
              <div className="col-6">
                <KeyValuePair
                  keyText="Position"
                  className="no-ellipsis"
                  value={data?.employeePosition || "-"}
                />
              </div>
            </div>
            <div className="mn-flex wrap fields">
              <KeyValuePair
                className="no-ellipsis"
                keyText="Hire Date"
                value={data?.dateHired?.toUpperCase() || "-"}
              />
            </div>
            <div className="mn-flex wrap fields">
              <KeyValuePair
                keyText="Organization Contact Number"
                value={formatContactNumber(data?.orgContactNumber) || "-"}
              />
            </div>
            <div className="backcard-address-container mn-flex wrap fields">
              <KeyValuePair
                className="backcard-address no-ellipsis"
                keyText="Organization Address"
                value={data?.orgAddress || "-"}
              />
            </div>
            <div className="sign-back-cntr">
              <div className="e-signature-cntr">
                <div className="e-sign-label">Authorized Signatory</div>
                {!isEmpty(data.authorizedESig) && (
                  <IonImg
                    className="e-sign-back-photo"
                    src={data.authorizedESig}
                  />
                )}
              </div>
              {!isEmpty(data.authorizedESig) ? (
                <IonLabel className="e-sign-name">
                  {data.authorizedSignatory}
                </IonLabel>
              ) : (
                "-"
              )}
            </div>
          </div>
        )}
        <div className="mn-vmc-details-body">
          <IonLabel className="mn-vmc-details-title">
            In case of emergency, please notify:
          </IonLabel>
          <div className="mn-flex wrap fields">
            <KeyValuePair
              keyText="Full Name"
              value={data.emergencyName || "-"}
            />
          </div>
          <div className="backcard-address-container mn-flex wrap fields">
            <KeyValuePair
              keyText="Address"
              className="backcard-address no-ellipsis"
              value={data.emergencyAddress || "-"}
            />
          </div>
          <div className="mn-flex wrap fields">
            <KeyValuePair
              keyText="Mobile Number"
              value={
                data && !isEmpty(data.emergencyMobileNumber)
                  ? formatContactNumber(
                    data.emergencyMobileNumber ?? ""
                    ) ?? "-"
                  : "-"
              }
            />
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className={`mn-vmc-back-view ${breakpoint}`}>
        {data.employmentType != MEMBER_ACCOUNT_TYPE_CONFIG.C.id && (
          <div className="mn-vmc-details-body">
            <IonLabel className="mn-vmc-details-title">
              Employment Information
            </IonLabel>  
            <div className="mn-flex column wrap gap-8">
              <KeyValuePair
                className="no-ellipsis"
                keyText="Employee Number"
                value={data?.employeeNumber || "-"}
              />
              <KeyValuePair
                className="no-ellipsis"
                keyText="Position"
                value={data?.employeePosition || "-"}
              />
              <KeyValuePair
                className="no-ellipsis"
                keyText="Hire Date"
                value={data?.dateHired?.toUpperCase() || "-"}
              />
              <KeyValuePair
              className="no-ellipsis"
                keyText="Organization Contact Number"
                value={formatContactNumber(data?.orgContactNumber) || "-"}
              />
              <KeyValuePair
                className="backcard-address no-ellipsis"
                keyText="Organization Address"
                value={data?.orgAddress || "-"}
              />
            </div>
            <div className="sign-back-cntr">
              <div className="e-signature-cntr">
                <div className="e-sign-label">Authorized Signatory</div>
                {!isEmpty(data.authorizedESig) && (
                  <IonImg
                    className="e-sign-back-photo"
                    src={data.authorizedESig}
                  />
                )}
              </div>
              {!isEmpty(data.authorizedESig) ? (
                <IonLabel className="e-sign-name">
                  {data.authorizedSignatory}
                </IonLabel>
              ) : (
                "-"
              )}
            </div>
          </div>
        )}
        <div className="mn-vmc-details-body">
          <IonLabel className="mn-vmc-details-title">
            In case of emergency, please notify:
          </IonLabel>
          <div className="mn-flex column wrap gap-8">
            <KeyValuePair
              keyText="Full Name"
              value={data.emergencyName || "-"}
            />
            <KeyValuePair
              keyText="Address"
              className="backcard-address no-ellipsis"
              value={data.emergencyAddress || "-"}
            />
            <KeyValuePair
              keyText="Mobile Number"
              value={
                data && !isEmpty(data.emergencyMobileNumber)
                  ? formatContactNumber(
                    data.emergencyMobileNumber ?? ""
                    ) ?? "-"
                  : "-"
              }
            />
          </div>
        </div>
      </div>
    );    
  }
};

export default CardBackView;

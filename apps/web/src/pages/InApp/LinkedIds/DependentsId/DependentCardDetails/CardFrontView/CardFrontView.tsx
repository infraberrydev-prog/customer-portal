import { IonImg, IonLabel } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
import "./CardFrontView.scss";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { iDepdentCardDetails } from "../DependentCardDetails";

const CardFrontView = ({ data }: { data: iDepdentCardDetails }) => {
  return (
    <>
      <div className="mn-vmc-details-body">
        <IonLabel className="mn-vmc-details-title">Member Information</IonLabel>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Gender" value={data?.gender || "--"} />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Date of Birth"
              value={data?.dateOfBirth || "--"}
            />
          </div>
        </div>
        <div className="verification-cntr">
          {!isEmpty(data?.signature) && (
            <div className="e-signature-cntr">
              <IonImg className="e-sign-photo" src={data?.signature} />
              <div className="e-sign-label">E-signature of Member</div>
            </div>
          )}
        </div>
      </div>
      <div className="mn-vmc-details-body">
        <IonLabel className="mn-vmc-details-title">
          Benefits Information
        </IonLabel>
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Account Number"
            value={data?.account_number?.toString() || "--"}
          />
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Coverage Start Date"
              value={data?.coverage_start_date || "--"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Coverage End Date"
              value={data?.coverage_start_date || "--"}
            />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Plan Type" value={data?.plan_type || "--"} />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Maximum Coverage Limit"
              value={
                data?.max_coverage_limit
                  ? `₱ ${data?.max_coverage_limit}`
                  : "--"
              }
            />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Account Type"
              value={data?.account_type || "--"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Relationship"
              value={data?.relationship || "--"}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CardFrontView;

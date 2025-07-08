import "./MNMemberPlanStatusBanner.scss";

import { IonIcon, IonLabel } from "@ionic/react";
import { warningOutline } from "ionicons/icons";
import { ReactNode } from "react";
import { useAuthStore } from "stores/global/auth";
import { MemberPlanStatusType } from "types/Global/constants";
import { iPayorIdInfo } from "types/User/users";

// TODO: Need to refactor with window period banner (create base banner component)

// TODO: Should be in the BE as it depends on the payor
const OONA_PAYOR_EMAIL_ADDRESS = "customerservice@oona.ph";

const STATUS_MESSAGE_MAP: Record<
  MemberPlanStatusType,
  (plan: string, policyNo: string, expiryDate?: string) => ReactNode
> = {
  S: (plan, policyNo) => (
    <>
      Your <span className="label-highlight">{plan}</span> under{" "}
      <span className="label-highlight">Policy No. {policyNo}</span> has been
      suspended. To reactivate your policy, please contact{" "}
      <span className="label-highlight">{OONA_PAYOR_EMAIL_ADDRESS}</span>
    </>
  ),

  C: (plan, policyNo, expiryDate) => (
    <>
      Your <span className="label-highlight">{plan}</span> under{" "}
      <span className="label-highlight">Policy No. {policyNo}</span> has been
      cancelled
      {expiryDate ? (
        <span className="label-highlight">{` last ${expiryDate}`}</span>
      ) : (
        ""
      )}
      . Reimbursement request will remain available for up to{" "}
      <span className="label-highlight">90 days</span> from the policy's expiry
      date.
    </>
  ),
};

interface iProps {
  className?: string;
}

const MNMemberPlanStatusBanner: React.FC<iProps> = ({ className = "" }) => {
  const { authMultiplePolicy } = useAuthStore();

  const payorIds: iPayorIdInfo[] = authMultiplePolicy
    ? authMultiplePolicy[0].payorId
    : [];

  const elements: JSX.Element[] = [];

  payorIds.map((info, index) => {
    const benefitsInfo = info.benefitsInformation;

    if (benefitsInfo) {
      const getMessage = STATUS_MESSAGE_MAP[benefitsInfo.status];
      if (!getMessage || typeof getMessage !== "function") return null;

      // TODO: need expiry date for cancelled status to be displayed
      // TODO: UI for expired policy after 90 days

      elements.push(
        <div className="member-status-warning" key={index}>
          <div
            className="warning-msg mn-flex row item-center gap-16"
            key={index}
          >
            <IonIcon src={warningOutline} className="warning-icon" />
            <IonLabel>
              {getMessage(benefitsInfo.plan.description, benefitsInfo.policyNo)}
            </IonLabel>
          </div>
        </div>
      );
    }
  });

  return elements.length > 0 ? (
    <div className={`member-status-warning ${className}`}>{elements}</div>
  ) : (
    <></>
  );
};

export default MNMemberPlanStatusBanner;

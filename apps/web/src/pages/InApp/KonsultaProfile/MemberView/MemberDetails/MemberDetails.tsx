import { IonLabel } from "@ionic/react";
import "./MemberDetails.scss";
import MemberKppIdCard from "../MemberKppIdCard/MemberKppIdCard";
import MemberQRDetails from "./MemberQRDetails/MemberQRDetails";
import { useBreakpoint } from "../../../../../utils/global";
import { useAuthStore } from "../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";

const MemberDetails = () => {
  const breakpoint = useBreakpoint();
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);

  return (
    <div className={`kpp-member-details-cntr ${breakpoint}`}>
      <div className="kpp-details-contents">
        <IonLabel className="kpp-member-details-name">{`Hi, ${authUser?.profile.personal.firstName}!`}</IonLabel>
        <IonLabel className="kpp-member-details-text">
          How can we help you today?
        </IonLabel>
        <IonLabel className="kpp-member-details-note">
          Note: To update your Konsulta information, log in to{" "}
          <span
            className="kpp-member-details-redirect"
            onClick={() => {
              window.open(
                "https://memberinquiry.philhealth.gov.ph/member/",
                "newTab"
              );
            }}
          >
            PhilHealth member portal
          </span>
          .
        </IonLabel>
      </div>

      <div className="kpp-member-cards">
        <MemberKppIdCard />
        <div className="kpp-member-qr-card mn-card secondary mn-bd-color">
          <MemberQRDetails />
        </div>
      </div>
    </div>
  );
};

export default MemberDetails;

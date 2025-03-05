import { IonLabel } from "@ionic/react";
import "./MemberDetails.scss";
import MemberKppIdCard from "../MemberKppIdCard/MemberKppIdCard";
import MemberQRDetails from "./MemberQRDetails/MemberQRDetails";
import { useBreakpoint } from "../../../../../utils/global";
//import { useAuthStore } from "../../../../../stores/global/auth";
//import { shallow } from "zustand/shallow";

const MemberDetails = () => {
  const breakpoint = useBreakpoint();
  //const [authUser] = useAuthStore((store) => [store.authUser], shallow);

  return (
    <div className={`kpp-member-details-cntr ${breakpoint}`}>
      <div className="kpp-member-cards-container">
        <div className="kpp-member-cards-inner-container">
          <div className="kpp-member-cards">
            <MemberKppIdCard />
            <div className="kpp-member-cards-link">
              <IonLabel className="kpp-member-details-note">
                This is your PhilHealth Konsulta ID.<br/>
                Present it at the designated clinics to avail your{" "}
                <span
                  className="kpp-member-details-redirect"
                  onClick={() => {
                    window.open(
                      "https://memberinquiry.philhealth.gov.ph/member/",
                      "newTab"
                    );
                  }}
                >
                  Konsulta benefits
                </span>
                .
              </IonLabel>
            </div>
          </div>
          <div className="kpp-member-qr-card mn-card secondary mn-bd-color">
            <MemberQRDetails />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDetails;

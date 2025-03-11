//import { useState, useEffect, useMemo } from "react";
//import { IonIcon } from "@ionic/react";
//import { chevronForward } from "ionicons/icons";
import "./KonsultaProfile.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
//import NonMemberView from "./NonMemberView/NonMemberView";
import MemberView from "./MemberView/MemberView";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";
//import KPPBanner from "./KPPBanner/KPPBanner";
//import { MNButton } from "../../../components/MNButton/MNButton";

const KonsultaProfile = () => {
  const breakpoint = useBreakpoint();
  const { /*authUser,*/ userKppProfile, /*setUserKppProfile,*/ isKppMember } = useAuthStore();
  console.log("isKppMember KonsultaProfile: ", isKppMember);
  console.log("userKppProfile: ", userKppProfile);
/*
  useEffect(() => {
    const fetchKppProfile = async () => {
      if (!authUser) return;
      try {
        const response = await getMemberKppProfile({
          memberExternalID: authUser.profile.id,
        });
        console.log("KPP Profile Response: ", response);
        if (response?.success) {
          setUserKppProfile(response.konsulta);
        }
      } catch (error) {
        console.error("Error fetching KPP profile:", error);
      }
    };
    fetchKppProfile();
  }, [authUser]); */
/*
  const renderPageView = useMemo(() => {
    const isKPPMember = authUser && userKppProfile;
    console.log("userKppProfile: ", userKppProfile);
    console.log("isKPPMember: ", isKPPMember);
    return isKppMember ? ( // TODO:
      // TODO: API integration - hardcoded to simulate member non member
      <MemberView />
    ) : (
      <>
        <div className="gc-banner-cntr">
          <KPPBanner />
          <MNButton
            fill="outline"
            className="learn-konsulta-btn"
            onClick={() => {
              window.open(
                "https://www.philhealth.gov.ph/konsulta/",
                "_blank"
              );
            }}
            children={
              <>
                Learn more about Konsulta &nbsp;
                <IonIcon src={chevronForward} />
              </>
            }
          />
        </div>
        <NonMemberView />
      </>
    );
  }, [authUser]);*/

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`konsulta-contents ${breakpoint}`}>
          <MemberView />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default KonsultaProfile;

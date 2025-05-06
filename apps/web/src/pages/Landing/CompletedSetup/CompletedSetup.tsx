import "./CompletedSetup.scss";
import { IonImg, IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { SuccessStarsIcon } from "assets";
// import DefaultMDFLXCard from "./DefaultMDFLXCard/DefaultMDFLXCard";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMemberProfileSetupStore } from "../MemberProfileSetup/store";
import { shallow } from "zustand/shallow";
import { useMemo } from "react";
import { isEmpty } from "lodash";
import { useCompletedSetupStore } from "./store";
import { useVerifyProfileStore } from "../Verification/store";
// import AIACard from "./AIACard/AIACard";

const CompletedSetup = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { clearInitialDetails } = useVerifyProfileStore();
  const { cleanUpSetup } = useMemberProfileSetupStore((store) => {
    return {
      cleanUpSetup: store.cleanUpSetup,
    };
  }, shallow);

  const { completedMemberProfileDetails } = useCompletedSetupStore((store) => {
    return {
      completedMemberProfileDetails: store.completedMemberProfileDetails,
    };
  }, shallow);

  const faceBioPhoto = useMemo(() => {
    return (
      completedMemberProfileDetails &&
      completedMemberProfileDetails.memberProfile.biometrics.faceBiometricsUrl
    );
  }, [
    completedMemberProfileDetails,
    completedMemberProfileDetails?.memberProfile.biometrics,
  ]);
  // todo: enable once API is ready
  // if (!completedMemberProfileDetails) return;
  return (
    <MNPageNavAnimation>
      <div className="mn-bg-pattern" />
      <div className={`completed-setup-screen ${breakpoint}`}>
        <div
          className={`completed-profile-card ${breakpoint} mn-card secondary`}
        >
          <div className="form-title-desc dark">
            <SuccessStarsIcon />
            <IonLabel className="form-title">Member Profile Complete!</IonLabel>
          </div>

          <div className="mn-flex column gap-8 item-center">
            {faceBioPhoto && !isEmpty(faceBioPhoto) && (
              <div className="complete-setup-gradient">
                <IonImg
                  src={faceBioPhoto ?? ""}
                  className="complete-setup-photo"
                />
              </div>
            )}
            {/* <DefaultMDFLXCard /> */}
            {/* <AIACard /> */}
          </div>
          <div className="mn-flex column gap-8 dark item-center">
            <IonLabel className="complete-lbl">
              Access your digital ID, verify your PhilHealth ID, and link other
              IDs simply by logging into your Mediflex account.
            </IonLabel>
            <IonLabel className="complete-lbl">
              More details have been sent to your personal email address.
            </IonLabel>
          </div>
          <div className="mn-flex column gap-16">
            <IonLabel className="complete-lbl bold">
              Visit us at https://www.mediflex.ph
            </IonLabel>
            <MNButton
              color="primary"
              onClick={() => {
                goTo(ROUTES_URL.logIn);
                clearInitialDetails();
                cleanUpSetup();
              }}
            >
              Done
            </MNButton>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default CompletedSetup;

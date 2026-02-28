import "./CompletedProfileSetup.scss";
import { IonLabel } from "@ionic/react";

import { SuccessStarsIcon } from "assets";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useProfileSetupStore } from "../useProfileSetupStore";
import { MNButton } from "components/MNButton/MNButton";
import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useProductActivationMutation } from "utils/hooks/useProductActivation";

const CompletedProfileSetup = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { profileDetails, newSignupUser, cleanupSetupProfile } = useProfileSetupStore();
  const { setActivationSuccess, setIsLoadingActivation } = useLoginStore();
  const { mutate: activateProduct } = useProductActivationMutation(() => {
    setActivationSuccess(true);
    setIsLoadingActivation(false);
  });

  if (!profileDetails) return;
  return (
    <MNPageNavAnimation>
      <div className="completed-profile-setup">
        <div className="mn-bg-pattern" />
        <div className={`completed-profile-setup-screen ${breakpoint}`}>
          <div
            className={`completed-profile-card ${breakpoint} mn-card secondary`}
          >
            <div className="form-title-desc dark">
              <SuccessStarsIcon />
              <IonLabel className="form-title">Member Profile Complete</IonLabel>
            </div>
            <div className="mn-flex column gap-8 dark item-center form-title-desc">
              <div className="form-desc">
                Thank you, you can now login using this email address:
              </div>
              <div className="form-desc">
                <b>{profileDetails.emailAddress}</b>
              </div>
              <div className="form-desc bold">
                <b>Activate your product with Mediflex!</b>
              </div>
              <div className="form-desc">
                Mediflex allows you to manage purchased products, verify your PhilHealth ID, and link other IDs.
              </div>
              <IonLabel className="form-desc info">
                For more info visit us at https://www.mediflex.ph
              </IonLabel>
            </div>
            <MNButton
                color="primary"
                onClick={() => {
                  activateProduct(
                    {
                      productCode: newSignupUser.memberId,
                      memberExternalId: newSignupUser.activationCode,
                    },
                  )
                  goTo(ROUTES_URL.logIn);
                  cleanupSetupProfile();
                }}
              >
                Log in to Mediflex
              </MNButton>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
}

export default CompletedProfileSetup;

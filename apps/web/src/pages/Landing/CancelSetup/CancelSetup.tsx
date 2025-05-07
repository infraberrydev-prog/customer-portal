import "./CancelSetup.scss";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../routes/constants/routes";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useMNDialogStore } from "../../../components/MNDialog/store";
import CancelDialog from "./CancelDialog/CancelDialog";

const CancelSetup = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { showDialog } = useMNDialogStore();

  return (
    <MNPageNavAnimation>
      <div className="mn-bg-pattern" />
      <div className={`public-profile-screen ${breakpoint}`}>
        <div className="cancel-screen-contents">
          <div
            className={`cancel-profile-card ${breakpoint} mn-card secondary`}
          >
            <div className="form-title-desc dark">
              <IonLabel className="form-title">Member Profile Setup</IonLabel>
              <IonLabel className="form-desc">
                If there is incorrect or misspelled information in your Member
                Profile, please coordinate with your respective HR department to
                make the necessary corrections.
              </IonLabel>
            </div>
            <>
              <div className="mn-flex gap-8">
                <MNButton
                  fill="outline"
                  color="primary"
                  onClick={() => {
                    goTo(ROUTES_URL.account.setup);
                  }}
                >
                  Back to Profile setup
                </MNButton>
                <MNButton
                  color="primary"
                  onClick={() => {
                    showDialog({
                      dialogComponent: <CancelDialog />,
                      hideCloseBtn: true,
                    });
                  }}
                >
                  Cancel Profile setup
                </MNButton>
              </div>
            </>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default CancelSetup;

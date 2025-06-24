import "./LoaCancelRequestDialog.scss";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { InfoYellowCircleIcon } from "assets/index";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";

const LoaCancelRequestDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { cleanUpStore } = useLoaRequestInfoStore();

  return (
    <div className={`loa-request-discard-id-dialog ${breakpoint}`}>
      <div className="cancel-content">
        <div className="mn-flex column gap-8 item-center">
          <InfoYellowCircleIcon className="warning-icon" />
          <IonLabel className="mn-content-title warning">
            Do you want to go back?
          </IonLabel>
        </div>
        <div>
          Your LOA request will be cancelled.
        </div>
      </div>
      <div className="consent-action-btns">
        <MNButton 
          fill="outline" 
          color="primary" 
          onClick={() => {hideDialog();}}>
          No, stay
        </MNButton>
        <MNButton
          className="mn-discard-id-btn"
          isFormComponent
          onClick={() => {
            hideDialog();
            cleanUpStore();
            goTo(ROUTES_URL.home.index);
          }}
        >
          Yes, go back
        </MNButton>
      </div>
    </div>
  );
};

export default LoaCancelRequestDialog;

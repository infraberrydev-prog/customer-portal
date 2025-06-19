import "./CancelRequestDialog.scss";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { InfoYellowCircleIcon, InfoRedCircleIcon } from "assets/index";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import { useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";

const CancelRequestDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { isEditingBanks } = useReimbursementRequestInfoStore();

  return (
    <div className={`reimbursement-request-discard-id-dialog ${breakpoint}`}>
      {isEditingBanks ? (
        <>
        <div className="cancel-content">
          <div className="mn-flex column gap-8 item-center">
            <InfoRedCircleIcon className="warning-icon" />
            <IonLabel className="mn-content-title warning">
              Cancel Changes?
            </IonLabel>
          </div>
          <div> Any changes made to the bank details will be cancelled. </div>
          <div> Are you sure you want to proceed? </div>
        </div>
        <div className="consent-action-btns">
          <MNButton 
            fill="outline" 
            color="primary" 
            onClick={() => {hideDialog();}}>
            No
          </MNButton>
          <MNButton
            className="mn-discard-id-btn-red"
            isFormComponent
            onClick={() => {
              hideDialog();
              goTo(ROUTES_URL.home.index);
            }}
          >
            Yes
          </MNButton>
        </div>
        </>
      ) : (
        <>
        <div className="cancel-content">
          <div className="mn-flex column gap-8 item-center">
            <InfoYellowCircleIcon className="warning-icon" />
            <IonLabel className="mn-content-title warning">
              Do you want to go back?
            </IonLabel>
          </div>
          <div>
            Your reimbursement request will be cancelled.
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
              goTo(ROUTES_URL.home.index);
            }}
          >
            Yes, go back
          </MNButton>
        </div>
        </>
      )}
    </div>
  );
};

export default CancelRequestDialog;

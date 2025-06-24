import "./CancelBankEditDialog.scss";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { InfoRedCircleIcon } from "assets/index";
import { IonLabel } from "@ionic/react";
// import { useReimbursementRequestInfoStore } from "../../useReimbursmentRequestInfoStore";

interface CancelBankEditDialogProps {
  onConfirm: () => void;
}

const CancelBankEditDialog = ({ onConfirm }: CancelBankEditDialogProps) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  // const { setIsEditingBanks } = useReimbursementRequestInfoStore();

  return (
    <div className={`reimbursement-bank-edit-discard-id-dialog ${breakpoint}`}>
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
          onClick={() => {
            hideDialog();
          }}
        >
          No
        </MNButton>
        <MNButton
          className="mn-discard-id-btn-red"
          isFormComponent
          onClick={() => {
            onConfirm();
            hideDialog();
          }}
        >
          Yes
        </MNButton>
      </div>
    </div>
  );
};

export default CancelBankEditDialog;

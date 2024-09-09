import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { mailOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";
import "./AccountReactivateDeactivateDialog.scss";

const AccountReactivateDeactivateDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`account-confirmation-dialog ${breakpoint}`}>
      <div className="account-title">Account Reactivation and Deactivation</div>
      <div className="account-desc">
        For account reactivation or deactivation, please send an email to
      </div>
      <div className="account-contact-content">
        <IonIcon src={mailOutline} size="small" />
        mediflex_contactus@medilink.com.
      </div>

      <div className="consent-action-btns">
        <MNButton className="mn-account -btn" onClick={hideDialog}>
          Close
        </MNButton>
      </div>
    </div>
  );
};

export default AccountReactivateDeactivateDialog;

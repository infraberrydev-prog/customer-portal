import { IonLabel } from "@ionic/react";
import { memo } from "react";
import "./ConsentDialog.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { useBreakpoint } from "utils/global";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { useFormsStore } from "../../../../stores/global/forms";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { InfoBlueCircleIcon } from "assets/index";

const ConsentDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const { setFormLoading, formLoading } = useFormsStore();
  const [signUpFormValues, setSuccessSignUp] = useSignUpStore(
    (store) => [store.signUpFormValues, store.setSuccessSignUp],
    shallow
  );
  const breakpoint = useBreakpoint();

  const handleSignUp = () => {
    // TODO: API HERE
    setFormLoading(true);
    // params for API
    console.log("signUpFormValues ---- ", signUpFormValues);
    try {
      setTimeout(() => {
        showToast("success", {
          message:
            "Successfully registered. Check your email to access your new MediFlex account.",
        });
        setSuccessSignUp(true);
        hideDialog();
        setFormLoading(false);
      }, 1500);
    } catch (error) {
      setFormLoading(false);
      console.log("onSubmit Error -- ", error);
    }
  };

  return (
    <div className={`consent-dialog ${breakpoint}`}>
      <div className="consent-ctnr">
        <InfoBlueCircleIcon />
        <IonLabel className="consent-title">Confirm Information</IonLabel>
        <IonLabel className="consent-text">
          By submitting, you confirm that the information provided is accurate
          and agree to sign up for MediFlex.
        </IonLabel>
      </div>

      <div className="consent-action-btns">
        <MNButton
          fill="outline"
          color="primary"
          onClick={hideDialog}
          disabled={formLoading}
        >
          Cancel
        </MNButton>
        <MNButton color="primary" onClick={handleSignUp} isFormComponent>
          Yes, confirm
        </MNButton>
      </div>
    </div>
  );
};

export default memo(ConsentDialog);

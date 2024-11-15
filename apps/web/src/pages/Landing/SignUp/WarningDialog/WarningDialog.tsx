import { IonLabel } from "@ionic/react";
import { memo } from "react";
import "./WarningDialog.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { useBreakpoint } from "utils/global";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { useFormsStore } from "../../../../stores/global/forms";
import { RENDER_PAGE } from "../config";
import { InfoDialogIcon } from "assets/index";

const WarningDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const { setFormLoading, formLoading } = useFormsStore();
  const [signUpFormValues, resetKppForm, setRenderPage] = useSignUpStore(
    (store) => [
      store.signUpFormValues,
      store.resetKppForm,
      store.setRenderPage,
    ],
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
        resetKppForm();
        hideDialog();
        setFormLoading(false);
        setRenderPage(RENDER_PAGE.signUp);
        console.info("done", RENDER_PAGE.signUp)
      }, 1500);
    } catch (error) {
      setFormLoading(false);
      console.log("onSubmit Error -- ", error);
    }
  };

  return (
    <div className={`consent-dialog ${breakpoint}`}>
      <div className="consent-ctnr">
        <InfoDialogIcon />
        <IonLabel className="consent-title">
          Account has not been created
        </IonLabel>
        <IonLabel className="consent-text">
          Returning to the previous screen will clear all data entered. This
          action cannot be undone.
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
        <MNButton
          className="consent-proceed-btn"
          color="danger"
          onClick={handleSignUp}
          isFormComponent
        >
          Yes, proceed
        </MNButton>
      </div>
    </div>
  );
};

export default memo(WarningDialog);

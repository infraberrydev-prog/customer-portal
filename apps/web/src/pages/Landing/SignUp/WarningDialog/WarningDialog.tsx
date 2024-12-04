import { IonLabel } from "@ionic/react";
import { memo } from "react";
import "./WarningDialog.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { useBreakpoint } from "utils/global";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { useFormsStore } from "../../../../stores/global/forms";
import { InfoDialogIcon } from "assets/index";
import { useAuthStore } from "../../../../stores/global/auth";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";
import { useInitAuthUser } from "../../../../utils/hooks/useInitAuthUser";

const WarningDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const { setFormLoading, formLoading } = useFormsStore();
  const [signUpFormValues, resetSignUp] = useSignUpStore(
    (store) => [store.signUpFormValues, store.resetSignUp],
    shallow
  );
  const { goTo } = useNavigateAnimation();
  const { handleRefetchUserData } = useInitAuthUser();
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);
  const breakpoint = useBreakpoint();

  const handleProceedBack = () => {
    // TODO: API HERE
    setFormLoading(true);
    // params for API
    console.log("signUpFormValues ---- ", signUpFormValues);
    try {
      if (authUser) {
        setTimeout(() => {
          setFormLoading(false);
          handleRefetchUserData();
          goTo(ROUTES_URL.konsultaProfile.index);
          hideDialog();
          resetSignUp();
        }, 1000);
      } else {
        setTimeout(() => {
          setFormLoading(false);
          resetSignUp();
          hideDialog();
        }, 1000);
      }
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
          onClick={handleProceedBack}
          isFormComponent
        >
          Yes, proceed
        </MNButton>
      </div>
    </div>
  );
};

export default memo(WarningDialog);

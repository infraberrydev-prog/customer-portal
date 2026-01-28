import "./CancelActivationDialog.scss"
import { IonLabel } from "@ionic/react";
import { SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useBreakpoint } from "utils/global";
import { useLoginStore } from "../../useLoginStore";
import { shallow } from "zustand/shallow";
import { RENDER_PAGE } from "../../config";
import { InfoYellowCircleIcon } from "assets/index";

interface iConsentForm {
  chkTerms: boolean;
  chkPolicy: boolean;
}

const CancelActivationDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iConsentForm>({
    reValidateMode: "onChange",
    mode: "all",
  });
  const { handleSubmit } = useFormMethods;
  const [ setRenderPage ] = useLoginStore((state) => [ state.setRenderPage ], shallow);

  const onSubmit: SubmitHandler<iConsentForm> = () => {
    goTo(ROUTES_URL.home.index);
    setRenderPage(RENDER_PAGE.login);
    hideDialog();
  };

  return (
    <div className={`cancel-product-activation-dialog ${breakpoint}`}>
      <div className="cancel-ctnr">
        <InfoYellowCircleIcon />
        <IonLabel className="cancel-title">Cancel Activation</IonLabel>
        <IonLabel className="cancel-text">
          Are you sure you want to cancel the product activation? You can still activate later by logging in to your Mediflex account.
        </IonLabel>
      </div>

      <div className="cancel-action-btns">
        <MNButton 
          fill="outline" 
          color="primary" 
          onClick={hideDialog}
        >
          No
        </MNButton>
        <MNButton
          className="mn-cancel-btn"
          onClick={handleSubmit(onSubmit)}
        >
          Yes, cancel
        </MNButton>
      </div>
    </div>
  );
};

export default CancelActivationDialog;

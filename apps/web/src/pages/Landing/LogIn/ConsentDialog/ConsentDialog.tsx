import { IonLabel } from "@ionic/react";
import { memo, useMemo } from "react";
import "./ConsentDialog.scss";
import {
  MNFormCheckbox,
  MNFormCheckboxProps,
} from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useBreakpoint } from "utils/global";
// import { useAuthStore } from "../../../../stores/global/auth";

interface iConsentForm {
  chkTerms: boolean;
  chkPolicy: boolean;
}

const MAIN_WEB_URL = import.meta.env.VITE_MAIN_WEB_URL;

const ConsentDialog = () => {
  const { hideDialog } = useMNDialogStore();
  // const { setAuthUser } = useAuthStore();

  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iConsentForm>({
    reValidateMode: "onChange",
    mode: "all",
  });
  const { handleSubmit, watch } = useFormMethods;

  const chkTermsField: MNFormCheckboxProps = {
    label: `I agree to the `,
    name: "chkTerms",
    className: "consent-chkbox ion-no-padding ion-no-margin",
  };

  const onSubmit: SubmitHandler<iConsentForm> = (data) => {
    console.log("consent -- ", data);
    goTo(ROUTES_URL.home.index); // make kunsulta profile as default
    hideDialog();
  };

  const watchCheckTerms = watch("chkTerms");

  const isDisabledConfirm = useMemo(() => {
    return !watchCheckTerms;
  }, [watchCheckTerms]);

  return (
    <div className={`consent-dialog ${breakpoint}`}>
      <div className="consent-ctnr">
        <IonLabel className="consent-title">Terms and Conditions</IonLabel>
        <IonLabel className="consent-text">
          By logging in, you adhere to the platform's Terms & Conditions and
          Data Privacy Policy.
        </IonLabel>
        <div className="consent-chk-ctnr">
          <FormProvider {...useFormMethods}>
            <div className="chk-lbl-ctnr">
              <MNFormCheckbox {...chkTermsField} />
              <a
                className="text-terms-policy"
                href={`${MAIN_WEB_URL}terms-and-conditions`}
                target="_blank"
              >
                Terms & Condition
              </a>
              and
              <a
                className="text-terms-policy"
                href={`${MAIN_WEB_URL}privacy-policy`}
                target="_blank"
              >
                Privacy Policy
              </a>
            </div>
          </FormProvider>
        </div>
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Disagree
        </MNButton>
        <MNButton
          color="primary"
          disabled={isDisabledConfirm}
          onClick={handleSubmit(onSubmit)}
        >
          Confirm
        </MNButton>
      </div>
    </div>
  );
};

export default memo(ConsentDialog);

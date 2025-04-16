import { IonLabel } from "@ionic/react";
import { memo, useMemo } from "react";
import "./ShareInfoConsentDialog.scss";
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
import { acceptConsent } from "services/auth";
import { getApiErrorMsg } from "utils/global";
import { AxiosError } from "axios";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { ConsentModuleType } from "../../../../types/Global/global";

interface iConsentForm {
  chkTerms: boolean;
  chkPolicy: boolean;
}

const MAIN_WEB_URL = import.meta.env.VITE_MAIN_WEB_URL;

const ShareInfoConsentDialog = ({
  onClickAgreeRoute,
  module,
  memberId,
}: {
  onClickAgreeRoute?: () => void;
  module: ConsentModuleType;
  memberId: string;
}) => {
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
    className: "share-info-consent-chkbox ion-no-padding ion-no-margin",
  };

  const onSubmit: SubmitHandler<iConsentForm> = async (data) => {
    console.log("consent -- ", data);
    if (!data.chkTerms) return;
    try {
      await acceptConsent({
        memberId: memberId,
        module: module,
        isAccepted: watchCheckTerms,
      });

      onClickAgreeRoute
        ? onClickAgreeRoute()
        : goTo(ROUTES_URL.memberManagement.addMember); // make konsulta profile as default;
      hideDialog();
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
    }
  };

  const watchCheckTerms = watch("chkTerms");

  const isDisabledConfirm = useMemo(() => {
    return !watchCheckTerms;
  }, [watchCheckTerms]);

  return (
    <div className={`share-info-consent-dialog ${breakpoint}`}>
      <div className="share-info-consent-ctnr">
        <IonLabel className="share-info-consent-title">
          Consent to Share Personal Information
        </IonLabel>
        <IonLabel className="share-info-consent-text">
          <div>
            You consent to the collection, use, processing, and storage of
            members' personal information in accordance with the provisions of
            the Data Privacy Act of 2012 and the platform’s Terms & Conditions
            and Data Privacy Policy.
          </div>
          <div>
            This information will be used solely for purposes specified at the
            time of collection, ensuring the utmost confidentiality and
            protection.
          </div>
        </IonLabel>
        <div className="share-info-consent-chk-ctnr">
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

      <div className="share-info-consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Disagree
        </MNButton>
        <MNButton
          color="primary"
          disabled={isDisabledConfirm}
          onClick={handleSubmit(onSubmit)}
        >
          Agree
        </MNButton>
      </div>
    </div>
  );
};

export default memo(ShareInfoConsentDialog);

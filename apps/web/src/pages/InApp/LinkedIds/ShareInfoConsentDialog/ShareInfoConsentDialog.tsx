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
import { useBreakpoint } from "utils/global";
import { acceptConsent } from "services/auth";
import { getApiErrorMsg } from "utils/global";
import { AxiosError } from "axios";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { ConsentModuleType } from "../../../../types/Global/global";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";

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
  const { showDialog, hideDialog } = useMNDialogStore();
  // const { setAuthUser } = useAuthStore();

  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iConsentForm>({
    reValidateMode: "onChange",
    mode: "all",
  });
  const { handleSubmit, watch } = useFormMethods;

  const chkTermsField: MNFormCheckboxProps = {
    label: "",
    name: "chkTerms",
    className: "share-info-consent-chkbox ion-no-padding ion-no-margin",
  };

  const onSubmit: SubmitHandler<iConsentForm> = async (data) => {
    if (!data.chkTerms) return;
    try {
      await acceptConsent({
        memberId: memberId,
        module: module,
        isAccepted: watchCheckTerms,
      });

      if (onClickAgreeRoute) {
        onClickAgreeRoute();
      }
      hideDialog();
    } catch (error) {
      // console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError.statusCode === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      } else {
        showToast("error", {
          message: errorResp,
        });
      }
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
              <div className="terms-policy">
                I agree to the{" "}
                <a
                  className="text-terms-policy"
                  href={`${MAIN_WEB_URL}terms-and-conditions`}
                  target="_blank"
                >
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a
                  className="text-terms-policy"
                  href={`${MAIN_WEB_URL}privacy-policy`}
                  target="_blank"
                >
                  Privacy Policy
                </a>
              </div>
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

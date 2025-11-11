import "./ShopCodeDialog.scss";
import { FormProvider, useForm } from "react-hook-form";
import { IonImg, IonLabel } from "@ionic/react";
import { UnlockShopIcon } from "assets/index";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import { useSelectedBrandStore } from "../../../Brands/store";
import { MNButton } from "components/MNButton/MNButton";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { DEFAULT_MIN_MAX, DEFAULT_NAME_PATTERN } from "utils/lib/validations";

export interface ShopCode {
  shopCode: string;
}

const ShopCodeDialog = () => {
  const breakpoint = useBreakpoint();
  const { authMultiplePolicy } = useAuthStore();
  const { hideDialog, setCustomDialogDismiss } = useMNDialogStore();
  const { selectedBrand, setTrainingRequested, setIsUnlocked } =
    useSelectedBrandStore();

  const useFormMethods = useForm<ShopCode>({
    mode: "all",
    reValidateMode: "onChange",
  });

  // const { handleSubmit, formState, watch, resetField } = useFormMethods;
  // const watchForms = watch();

  const shopCodeField: MNFormInputProps = {
    label: "Shop code",
    name: "shopCode",
    type: "text",
    placeholder: "XXXX-XXXX",
    maxlength: 8,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("Shop Code"),
    },
    showRequiredMarker: true,
    errorMsg: "Invalid Shop Code entered",
  };

  if (selectedBrand?.trainingRequested) {
    return (
      <FormProvider {...useFormMethods}>
        <div className={`shop-code-dialog ${breakpoint}`}>
          <div className="code-content">
            <div className="mn-flex column gap-8">
              <IonLabel className="mn-content-title">
                What's a Shop Code?
              </IonLabel>
            </div>
            <div className="mn-content-text">
              Complete your signup to get your <b>shop code</b>. It lets you
              unlock the catalog and make your first referral.
            </div>
          </div>
          <div className="action-btns">
            <MNFormInput {...shopCodeField} />
            <MNButton
              className="unlock-btn"
              fill="solid"
              color="primary"
              isFormComponent
              onClick={() => {
                setIsUnlocked(true);
                showToast("success", {
                  message: "Catalog successfully unlocked.",
                  hideIcon: true,
                });
                hideDialog();
              }}
            >
              <div className="mn-flex row gap-8 item-center unlock">
                <IonImg src={UnlockShopIcon} />
                Unlock
              </div>
            </MNButton>
          </div>
        </div>
      </FormProvider>
    );
  } else if (authMultiplePolicy) {
    return (
      <div className={`shop-code-dialog ${breakpoint}`}>
        <div className="code-content training">
          <div className="mn-flex column gap-8">
            <IonLabel className="mn-content-title">Training Link Sent</IonLabel>
          </div>
          <div className="mn-content-text">
            We’ve sent the instructions to{" "}
            <b>{authMultiplePolicy[0].mediflexId.personalInfo.email}</b>. Please
            check to start the training.
          </div>
        </div>
        <div className="action-btns training">
          <MNButton
            className="unlock-btn"
            fill="solid"
            color="primary"
            isFormComponent
            onClick={() => {
              hideDialog();
              setCustomDialogDismiss(() => setTrainingRequested(true));
              // setTimeout(() => {
              //   setTrainingRequested(true);
              // }, 10);
            }}
          >
            <div className="mn-flex row gap-8 item-center unlock">Okay</div>
          </MNButton>
        </div>
      </div>
    );
  }
};

export default ShopCodeDialog;

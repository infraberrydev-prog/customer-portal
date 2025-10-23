import "./ShopCodeDialog.scss";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { IonImg, IonLabel } from "@ionic/react";
import { UnlockShopIcon } from "assets/index";
import { FormProvider, useForm } from "react-hook-form";
import { MNFormInput, MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import { DEFAULT_MAX, DEFAULT_MIN_MAX, DEFAULT_NAME_PATTERN } from "utils/lib/validations";
import { showToast } from "components/MNToastMessage/MNToastMessage";

export interface ShopCode {
  shopCode: string;
}

const ShopCodeDialog = () => {
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();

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
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("Shop Code"),
    },
    showRequiredMarker: true,
  };

  return (
    <FormProvider {...useFormMethods}>
      <div className={`shop-code-dialog ${breakpoint}`}>
        <div className="code-content">
          <div className="mn-flex column gap-8">
            <IonLabel className="mn-content-title">
              What's a Shop Code?
            </IonLabel>
          </div>
          <div>
            Complete your signup to get your shop code. 
            It lets you unlock the catalog and make your first referral.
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
};

export default ShopCodeDialog;

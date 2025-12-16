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
import { useMutation } from "@tanstack/react-query";
import { unlockProductList } from "services/shop/catalog";
import { useFormsStore } from "stores/global/forms";
import { isEmpty } from "lodash";
import { createCodePattern } from "utils/lib/validations/codeInput";
import { queryClient } from "routes/RouterQuery";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";

export interface ShopCode {
  shopCode: string;
}

const ShopCodeDialog = () => {
  const breakpoint = useBreakpoint();
  const { authMultiplePolicy, authUser } = useAuthStore();
  const { setFormLoading } = useFormsStore();
  const { hideDialog, setCustomDialogDismiss } = useMNDialogStore();
  const { selectedBrand, setTrainingRequested, setIsUnlocked } =
    useSelectedBrandStore();

  const { refetchUserProfile } = useInitAuthUser();

  const useFormMethods = useForm<ShopCode>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, formState, watch, setError, clearErrors } =
    useFormMethods;
  const watchForms = watch();
  const isValid = watchForms.shopCode;

  const shopCodeFieldName = "shopCode";
  const shopCodePattern = createCodePattern(4, 2);
  const shopCodeField: MNFormInputProps = {
    label: "Shop code",
    name: shopCodeFieldName,
    type: "text",
    placeholder: "XXXX-XXXX",
    maxlength: 9,
    rules: {
      required: "This field is required.",
      pattern: shopCodePattern.pattern,
    },
    showRequiredMarker: true,
    customOnChange: (value) => {
      clearErrors(shopCodeFieldName);
      useFormMethods.setValue(
        shopCodeFieldName,
        shopCodePattern.formatter(value ?? ""),
        {
          shouldValidate: true,
        }
      );
    },
  };

  const unlockProductListMutation = useMutation({
    mutationFn: unlockProductList,
    onSuccess: async (data) => {
      if (data?.status?.success) {
        await refetchUserProfile();
        setIsUnlocked(true);
        showToast("success", {
          message: "Catalog successfully unlocked.",
          hideIcon: true,
        });
        queryClient.invalidateQueries({
          queryKey: ["GET_CATALOGS", selectedBrand?.id ?? ""],
        });
        queryClient.invalidateQueries({
          queryKey: ["GET_USER_PROFILE"],
        });
        hideDialog();
      } else {
        throw new Error(data?.status?.message ?? "");
      }
    },
    onError: () => {
      setError(shopCodeFieldName, {
        type: "manual",
        message: "Invalid Shop Code entered",
      });
    },
    onSettled: () => {
      setFormLoading(false);
    },
  });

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
              Complete your training to get your <b>shop code</b>. It lets you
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
              disabled={!isEmpty(formState.errors) || !isValid}
              onClick={() => {
                handleSubmit(async (data) => {
                  setFormLoading(true);
                  await unlockProductListMutation.mutateAsync({
                    params: {
                      code: data.shopCode,
                      catalogId: selectedBrand?.id || 0,
                      memberExternalId: authUser?.profile.id || "",
                    },
                  });
                })();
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

import "./ProductCodeDialog.scss";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { IonLabel } from "@ionic/react";
import { createProductCodePattern } from "utils/lib/validations/codeInput";
import { isEmpty } from "lodash";
import { queryClient } from "routes/RouterQuery";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useAuthStore } from "stores/global/auth";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useProductActivationMutation } from "utils/hooks/useProductActivation";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";
import { MNButton } from "components/MNButton/MNButton";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useFormsStore } from "stores/global/forms";
import { QUERY_KEY } from "services/purchases/purchase";

export interface ProductCode {
  productCode: string;
}

const ProductCodeDialog = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();
  const { activationCode, setActivationCode } = useProfileSetupStore();
  const { hideDialog } = useMNDialogStore();
  const { setFormLoading } = useFormsStore();

  const useFormMethods = useForm<ProductCode>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { 
    formState,
    handleSubmit, 
    watch, 
    clearErrors, 
    setError, 
    resetField 
  } = useFormMethods;
  const watchForms = watch();
  const isValid = watchForms.productCode;

  const productCodeFieldName = "productCode";
  const productCodePattern = createProductCodePattern();
  const productCodeField: MNFormInputProps = {
    label: "Product code",
    name: productCodeFieldName,
    type: "text",
    placeholder: "Enter Product Code",
    // maxlength: 14,
    rules: {
      required: "This field is required.",
      pattern: productCodePattern.pattern,
    },
    showRequiredMarker: true,
    customOnChange: (value) => {
      clearErrors(productCodeFieldName);
      useFormMethods.setValue(
        productCodeFieldName,
        productCodePattern.formatter(value ?? ""),
        {
          shouldValidate: true,
        }
      );
    },
  };

  const { mutate: activateProduct } = useProductActivationMutation(() => {
    queryClient.invalidateQueries({
      queryKey: [QUERY_KEY.getPurchaseList],
      exact: false,
    });
    setFormLoading(false);
    setActivationCode("");
    showToast("success", {
      message: "Product successfully activated.",
    });
    hideDialog();
  }, () => {
    setFormLoading(false);
    setError("productCode", {
      type: "manual",
      message: "Invalid product code.",
    });
  });

  useEffect(() => {
    resetField("productCode", {
      defaultValue: activationCode
    });
  }, [activationCode]);

  return (
    <FormProvider {...useFormMethods}>
      <div className={`product-code-dialog ${breakpoint}`}>
        <div className="code-content">
          <div className="mn-flex column gap-8">
            <IonLabel className="mn-content-title">
              Activate Product
            </IonLabel>
          </div>
          <div className="mn-content-text">
            Enter your product code to activate.
          </div>
        </div>
        <div className="action-btns">
          <MNFormInput {...productCodeField} />
          <MNButton
            className="activate-btn"
            fill="solid"
            color="primary"
            isFormComponent
            disabled={!isEmpty(formState.errors) || !isValid}
            onClick={() => {
              handleSubmit((formData) => {
                setFormLoading(true);
                activateProduct(
                  {
                    productCode: formData.productCode,
                    memberExternalId: authUser?.profile.id ?? "",
                  },
                )
              })();
            }}
          >
            Activate
          </MNButton>
        </div>
      </div>
    </FormProvider>
  );
};

export default ProductCodeDialog;

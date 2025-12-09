import { FormProvider, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";

import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNButton } from "components/MNButton/MNButton";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";

import { getFormProps, RedeemVoucherForm } from "./form";

import "./RedeemVoucher.scss";
import { redeemVoucher } from "services/shop/order";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  ErrCallBackFnParams,
  useMNDisplayError,
} from "utils/hooks/useMNDisplayError";
import { IonSpinner } from "@ionic/react";

const RedeemVoucher = () => {
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({
    type: null,
    message: "",
  });

  const breakpoint = useBreakpoint();
  const { code, catalogId: catalogIdStr } = useParams();

  const formProps = getFormProps();

  const useFormMethods = useForm<RedeemVoucherForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, formState } = useFormMethods;
  const { isValid } = formState;

  /** API Request */
  const redeemVoucherMutation = useMutation({
    mutationFn: redeemVoucher,
    onSuccess: (data) => {
      if (data?.code && data?.message) {
        setStatus({ type: "success", message: data.message });
      }
    },
  });

  useMNDisplayError({
    error: redeemVoucherMutation.error,
    isError: redeemVoucherMutation.error ? true : false,
    callBackFn: (params?: ErrCallBackFnParams) => {
      if (params?.msg) {
        setStatus({ type: "error", message: params?.msg });
      }
    },
  });

  const isResultError = status.type === "error";

  return (
    <MNPageNavAnimation>
      <div className="mn-bg-pattern" />
      <div className={`shop-redeem-voucher-page ${breakpoint}`}>
        <div className={`shop-redeem-voucher__container ${breakpoint}`}>
          <div className="mn-text title shop-redeem-voucher__header">
            Redeem Voucher
          </div>

          <div className="mn-text description">
            Please input the Secret Key to redeem the voucher.
          </div>

          <FormProvider {...useFormMethods}>
            <MNKeyValuePair keyText="Voucher Code" value={code} />
            <MNFormInput {...formProps.secretKeyField} />

            {status.message && (
              <div
                className={`form-result ${isResultError ? "error" : "success"}`}
              >
                {`${isResultError ? "Error: " : ""}${status.message}`}
              </div>
            )}

            <MNButton
              color="primary w-auto"
              disabled={!isValid || redeemVoucherMutation.isPending}
              isFormComponent
              onClick={handleSubmit(async (data) => {
                const catalogId = parseInt(catalogIdStr || "", 10);
                if (!code || !catalogId || isNaN(catalogId)) return;

                await redeemVoucherMutation.mutateAsync({
                  code,
                  catalogId,
                  apiKey: data.secretKey,
                });
              })}
            >
              <div className="mn-text description">SUBMIT</div>
              {redeemVoucherMutation.isPending && <IonSpinner color="light" />}
            </MNButton>
          </FormProvider>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default RedeemVoucher;

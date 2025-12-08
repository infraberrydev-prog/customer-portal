import { FormProvider, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";

import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNButton } from "components/MNButton/MNButton";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";

import { getFormProps, RedeemVoucherForm } from "./form";

import "./RedeemVoucher.scss";

const RedeemVoucher = () => {
  const breakpoint = useBreakpoint();
  const { code } = useParams();

  const formProps = getFormProps();

  const useFormMethods = useForm<RedeemVoucherForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, formState } = useFormMethods;
  const { isValid } = formState;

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
            <MNKeyValuePair
              keyText="Voucher Code"
              // className="recipient-data"
              value={code}
            />
            <MNFormInput {...formProps.secretKeyField} />

            <div className={`form-result`}></div>

            <MNButton
              color="primary w-auto"
              disabled={!isValid}
              onClick={handleSubmit(() =>
                // TODO
                console.log("tada")
              )}
            >
              <div className="mn-text description">SUBMIT</div>
            </MNButton>
          </FormProvider>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default RedeemVoucher;

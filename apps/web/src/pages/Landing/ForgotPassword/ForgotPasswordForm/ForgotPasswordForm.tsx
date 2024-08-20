import { memo, useMemo, useState } from "react";
import "./ForgotPasswordForm.scss";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { LockIcon } from "assets/index";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../../../components/forms/MNFormInput/MNFormInput";
import { MNButton } from "../../../../components/MNButton/MNButton";
import { emailValidation } from "utils/lib/common";
import { isEmpty } from "lodash";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";


interface iForgotPwdForm {
  emailAddress: string;
}

const ForgotPasswordForm = () => {
  const { goTo } = useNavigateAnimation();

  const [isSubmitted, setIsSubmitted] = useState(false);

  const useFormMethods = useForm<iForgotPwdForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch } = useFormMethods;

  const emailField: MNFormInputProps = {
    label: "Email Address",
    name: "emailAddress",
    type: "email",
    placeholder: "email@domain.ph",
    rules: {
      required: "Email is required.",
      pattern: emailValidation(),
    },
  };

  const emailWatch = watch("emailAddress");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(emailWatch);

    return fieldsEmpty;
  }, [emailWatch]);

  const onSubmit: SubmitHandler<iForgotPwdForm> = (data) => {
    console.log("forgot-pwd -- ", data);
    // Do call api here
    setIsSubmitted(true);
  };

  const backToLogin = () => {
    goTo(-1);
  };

  return (
    <div className="forgot-pwd-form-contents">
      <div className="forgot-pwd-form-card mn-card secondary mn-border-color">
        <div className="form-icon">
          <LockIcon />
        </div>
        <div className="form-title-desc dark">
          <div className="form-title">{`Forgot Password?`}</div>
          <div className="form-desc">
            {!isSubmitted
              ? "Input your account’s email address."
              : "A password reset link has been sent to your email."}
          </div>
        </div>

        <div className="form-fields">
          {!isSubmitted && (
            <>
              <FormProvider {...useFormMethods}>
                <MNFormInput {...emailField} />
                <MNButton
                  className="contact-btn-submit"
                  disabled={hasEmptyFields}
                  onClick={handleSubmit(onSubmit)}
                >
                  Submit
                </MNButton>
              </FormProvider>
              <button onClick={backToLogin} className="btn-back">
                Back to Login
              </button>
            </>
          )}
          {isSubmitted && (
            <MNButton className="contact-btn-submit" onClick={backToLogin}>
              Back to Login
            </MNButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default memo(ForgotPasswordForm);

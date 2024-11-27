import { memo, useMemo } from "react";
import "./LoginForm.scss";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormCheckbox,
  MNFormCheckboxProps,
} from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNButton } from "components/MNButton/MNButton";
import { emailValidation } from "utils/lib/common";
import { useLoginStore } from "../useLoginStore";
import { RENDER_PAGE } from "../config";
import { includes, isEmpty } from "lodash";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";
import { loginUser } from "../../../../services/auth";
import { getApiErrorMsg } from "../../../../utils/global";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { useFormsStore } from "../../../../stores/global/forms";

interface iLogInForm {
  emailAddress: string;
  password: string;
}

const LoginForm = () => {
  const { goTo } = useNavigateAnimation();
  const { setRenderPage, setEmailAddress, setPassword } = useLoginStore();

  const useFormMethods = useForm<iLogInForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch } = useFormMethods;

  // const breakpoint = useBreakpoint();

  const emailField: MNFormInputProps = {
    label: "Email Address",
    name: "emailAddress",
    type: "email",
    placeholder: "email@domain.com",
    rules: {
      required: "This is required.",
      pattern: emailValidation(),
    },
  };

  const passwordField: MNFormInputProps = {
    label: "Password",
    name: "password",
    type: "password",
    placeholder: "********",
    rules: {
      required: "This is required.",
    },
  };
  const rememberMeField: MNFormCheckboxProps = {
    label: `Remember me`,
    name: "rememberMe",
    className: "ion-no-padding ion-no-margin",
  };

  const emailWatch = watch("emailAddress");
  const passwordWatch = watch("password");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(emailWatch) || isEmpty(passwordWatch);

    return fieldsEmpty;
  }, [emailWatch, passwordWatch]);
  const { setFormLoading } = useFormsStore();
  const onSubmit: SubmitHandler<iLogInForm> = async (data) => {
    console.log("login -- ", data);
    setEmailAddress(data.emailAddress);
    setPassword(data.password);
    setFormLoading(true);
    // TODO: API integration - hardcoded to simulate member non member
    const isMember = includes(data.emailAddress, "member");
    const memberType = includes(data.emailAddress, "dependent"); // hardcore to set member type

    if (isMember || memberType) {
      setRenderPage(RENDER_PAGE.otp);
      setFormLoading(false);
    } else {
      try {
        const response = await loginUser({
          email: data.emailAddress,
          password: data.password,
        });
        console.log("response ---- ", response);
        if (response && response.success) {
          setRenderPage(RENDER_PAGE.otp);
        }
        setFormLoading(false);
      } catch (error) {
        console.log("error -- ", error);
        const errorResp = getApiErrorMsg(error as unknown as AxiosError);
        showToast("error", {
          message: errorResp,
        });
        setFormLoading(false);
      }
    }
  };

  return (
    <div className="login-form-contents">
      <div className="login-form-card mn-card secondary mn-border-color">
        <div className="form-title-desc dark">
          <div className="form-title">{`Customer Login`}</div>
          <div className="form-desc">Enter your credentials to continue</div>
        </div>

        <div className="form-fields">
          <FormProvider {...useFormMethods}>
            <MNFormInput {...emailField} />
            <MNFormInput {...passwordField} />
            <div className="remember-forgot-cta">
              <MNFormCheckbox {...rememberMeField} />
              <button
                className="login-forgot-password primary"
                onClick={() => {
                  goTo(ROUTES_URL.forgotPassword);
                }}
              >
                Forgot Password?
              </button>
            </div>
            <MNButton
              className="contact-btn-submit"
              disabled={hasEmptyFields}
              onClick={handleSubmit(onSubmit)}
              isFormComponent
            >
              Log In as Customer
            </MNButton>
            <div className="mn-policies-container text-center dark">
              Don't have an account?{" "}
              <span
                className="highlight-text"
                onClick={() => {
                  goTo(ROUTES_URL.signUp);
                }}
              >
                Sign up
              </span>
            </div>
          </FormProvider>
          {/* TODO: comment out this once TnC and PP content is okay and ready */}
          {/* <div className="mn-policies-container text-center dark">
            By proceeding, you agree to our
            <a
              href="https://www.medilink.com.ph/"
              target="_newTab"
              className="highlight-text"
            >{` Terms & Conditions `}</a>
            and{" "}
            <a
              href="https://www.medilink.com.ph/"
              target="_newTab"
              className="highlight-text"
            >
              Privacy Policy
            </a>
            .
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default memo(LoginForm);

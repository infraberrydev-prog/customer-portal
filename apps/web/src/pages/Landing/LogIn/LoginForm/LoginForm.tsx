import "./LoginForm.scss";
import { memo, useEffect, useMemo } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { alertCircleOutline } from "ionicons/icons";
import { IonIcon, IonLabel } from "@ionic/react";
import { getApiErrorMsg, useBreakpoint, LOGIN_ERRORS } from "utils/global";
import { isEmpty } from "lodash";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import { loginUser } from "services/auth";
import { shallow } from "zustand/shallow";
import { useFormsStore } from "stores/global/forms";
import { useLoginStore } from "../useLoginStore";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { DEFAULT_MAX, DEFAULT_MIN_MAX } from "utils/lib/validations";
import { RENDER_PAGE } from "../config";
import { AxiosError } from "axios";
import { MNButton } from "components/MNButton/MNButton";
import ROUTES_URL from "routes/constants/routes";
import MNBannerInfo from "components/MNBannerInfo/MNBannerInfo";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";
import { useCheckRedirectionActivate } from "utils/hooks/useProductActivation";
import { useAppProductCode } from "utils/hooks/useAppProductCode";

interface iLogInForm {
  emailAddress: string;
}

const LoginForm = ({
  updateSwiperHeight,
}: {
  updateSwiperHeight?: () => void;
}) => {
  const { goTo } = useNavigateAnimation();
  const {
    setRenderPage,
    setEmailAddress,
    setEmailAddressDisplay,
    notVerified,
    setNotVerified,
    setIsLocked,
    isLocked,
    setOtpError,
    setToken,
    setIsLoadingActivation,
    redirectionActivateProduct,
  } = useLoginStore();
  const appProductCode = useAppProductCode();
  const { setActivationSources } = useProfileSetupStore();
  const { retrievedProductCode } = useCheckRedirectionActivate(true);

  const [emailAddress, setPrevEmailAddress] = useLoginStore(
    (state) => [state.emailAddress, state.setPrevEmailAddress],
    shallow
  );

  const useFormMethods = useForm<iLogInForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      emailAddress: "",
    },
  });
  const { handleSubmit, watch } = useFormMethods;
  const breakpoint = useBreakpoint();

  const emailField: MNFormInputProps = {
    label: "Email Address",
    name: "emailAddress",
    type: "email",
    placeholder: "email@domain.ph",
    maxlength: DEFAULT_MAX,
    onKeyDown: (event: React.KeyboardEvent) => {
      const charCode = event.key;
      if (
        charCode === "Backspace" ||
        charCode === "Delete" ||
        charCode === "ArrowLeft" ||
        charCode === "ArrowRight" ||
        charCode === "Tab"
      ) {
        return;
      }

      if (event.key === " ") {
        event.preventDefault();
      }
    },
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      pattern: emailValidation(),
      validate: emailValidateChars,
    },
    showRequiredMarker: redirectionActivateProduct,
  };

  const emailWatch = watch("emailAddress");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(emailWatch);
    return fieldsEmpty;
  }, [emailWatch]);

  const { setFormLoading } = useFormsStore();
  const onSubmit: SubmitHandler<iLogInForm> = async (data) => {
    setPrevEmailAddress(emailAddress);
    setEmailAddress(data.emailAddress);
    setEmailAddressDisplay(data.emailAddress);
    setFormLoading(true);
    // TODO: API integration - hardcoded to simulate member non member
    try {
      const response = await loginUser({
        email: data.emailAddress,
        productCode: appProductCode,
      });
      if (response && response.success) {
        setRenderPage(RENDER_PAGE.otp);
        setToken(response.token);
      }
      setFormLoading(false);
      setNotVerified(false);
      setIsLocked(false);
      if (redirectionActivateProduct) setIsLoadingActivation(true);
      setOtpError("");
    } catch (error) {
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      //console.log("error Login -- ", errorResp);
      setToken("");
      setFormLoading(false);
      if (errorResp === LOGIN_ERRORS.INVALID_EMAIL) {
        setNotVerified(true);
      } else if (errorResp === LOGIN_ERRORS.ACCOUNT_LOCKED) {
        setIsLocked(true);
        updateSwiperHeight?.();
        setRenderPage(RENDER_PAGE.login);
      }
    }
  };

  const errorBanner = useMemo(() => {
    return notVerified ? (
      <div className={`login-warning ${breakpoint}`}>
        <div className="warning-msg mn-flex row item-center gap-16">
          <IonIcon
            src={alertCircleOutline}
            color="danger"
            className="warning-icon"
            size={"large"}
          />
          <IonLabel className="warning-login-msg">
            User not found. Ensure the email address is correct or contact
            support for assistance.
          </IonLabel>
        </div>
      </div>
    ) : (
      <></>
    );
  }, [notVerified, breakpoint]);

  const lockBanner = (
    <MNBannerInfo
      icon={
        <IonIcon
          src={alertCircleOutline}
          color="danger"
          className="banner-icon"
        />
      }
      message="Your account has been temporarily locked. Please try logging in again after 10 minutes."
      status="warning"
    />
  );

  const loginComponent = () => (
    <>
      <div className="form-title-desc dark">
        <div className="form-title">{`Login`}</div>
        <div className="form-desc"> Enter your credentials to continue. </div>
        {errorBanner}
        {isLocked && lockBanner}
      </div>
      <div className="form-fields">
        <FormProvider {...useFormMethods}>
          <MNFormInput {...emailField} />
          <MNButton
            className="contact-btn-submit"
            disabled={hasEmptyFields}
            onClick={handleSubmit(onSubmit)}
            isFormComponent
          >
            Log in
          </MNButton>
          <div className="mn-policies-container text-center dark">
            Can't access your account?
            <span
              className="highlight-text"
              onClick={() => {
                goTo(ROUTES_URL.loginCredentials);
              }}
            >
              {` Get help`}
            </span>
          </div>
        </FormProvider>
      </div>
    </>
  );

  const loginRedirectionComponent = () => (
    <>
      <div className="form-title-desc dark">
        <div className="form-title">{`Login and Activate`}</div>
        <div className="form-desc">
          {" "}
          Login to your Mediflex portal to activate your product.{" "}
        </div>
      </div>
      <div className="form-fields">
        <FormProvider {...useFormMethods}>
          <MNFormInput {...emailField} />
          <MNButton
            className="contact-btn-submit"
            disabled={hasEmptyFields}
            onClick={handleSubmit(onSubmit)}
            isFormComponent
          >
            Log in
          </MNButton>
          <div className="mn-policies-container text-center dark activate-purchase">
            Don't have an account yet?
          </div>
          <MNButton
            className="contact-btn-submit"
            onClick={() => {
              setActivationSources({
                code: retrievedProductCode ?? "",
                source: "signup",
              });
              goTo(ROUTES_URL.create.setup);
            }}
            isFormComponent
          >
            Create an Account
          </MNButton>
          <div className="mn-policies-container text-center dark activate-purchase">
            Can't access your account?
            <span
              className="highlight-text"
              onClick={() => {
                goTo(ROUTES_URL.loginCredentials);
              }}
            >
              {` Get help`}
            </span>
          </div>
        </FormProvider>
      </div>
    </>
  );

  useEffect(() => {
    return () => {
      setNotVerified(false);
      setIsLocked(false);
    };
  }, []);

  return (
    <div className={`login-form-contents ${notVerified ? "notVerified" : ""}`}>
      {redirectionActivateProduct
        ? loginRedirectionComponent()
        : loginComponent()}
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
  );
};

export default memo(LoginForm);

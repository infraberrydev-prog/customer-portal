import { memo, useMemo, useState } from "react";
import "./LoginForm.scss";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { MNButton } from "components/MNButton/MNButton";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import { useLoginStore } from "../useLoginStore";
import { RENDER_PAGE } from "../config";
import { isEmpty } from "lodash";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";
import { loginUser } from "../../../../services/auth";
import { getApiErrorMsg } from "../../../../utils/global";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { useFormsStore } from "../../../../stores/global/forms";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
} from "../../../../utils/lib/validations";
import { alertCircleOutline } from "ionicons/icons";
import { IonIcon, IonLabel } from "@ionic/react";

interface iLogInForm {
  emailAddress: string;
}

const LoginForm = () => {
  const { goTo } = useNavigateAnimation();
  const { setRenderPage, setEmailAddress, setEmailAddressDisplay } =
    useLoginStore();
  const useFormMethods = useForm<iLogInForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      emailAddress: "",
    },
  });
  const { handleSubmit, watch } = useFormMethods;
  const [notVerified, setNotverified] = useState<boolean>(false);
  // const breakpoint = useBreakpoint();

  const emailField: MNFormInputProps = {
    label: "Email Address",
    name: "emailAddress",
    type: "email",
    placeholder: "email@domain.com",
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
  };

  const emailWatch = watch("emailAddress");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(emailWatch);
    return fieldsEmpty;
  }, [emailWatch]);

  const { setFormLoading } = useFormsStore();
  const onSubmit: SubmitHandler<iLogInForm> = async (data) => {
    setEmailAddress(data.emailAddress);
    setEmailAddressDisplay(data.emailAddress);
    setFormLoading(true);
    // TODO: API integration - hardcoded to simulate member non member
    try {
      const response = await loginUser({
        email: data.emailAddress,
      });
      if (response && response.success) {
        setRenderPage(RENDER_PAGE.otp);
      }
      setFormLoading(false);
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        icon: alertCircleOutline,
        message: errorResp,
      });
      setFormLoading(false);
      setNotverified(true);
    }
  };

  const errorBanner = useMemo(() => {
    return notVerified ? (
      <div className="login-warning">
        <div className="warning-msg mn-flex row item-center gap-16">
          <IonIcon
            src={alertCircleOutline}
            color="danger"
            className="warning-icon"
            size={"large"}
          />
          <IonLabel>
            User not found. Ensure the email address is correct or contact support for assistance.
          </IonLabel>
        </div>
      </div>
    ) : (
      <></>
    );
  }, [notVerified]);

  return (
    <div className="login-form-contents">
      <div className="login-form-card mn-card secondary mn-border-color">
        <div className="form-title-desc dark">
          <div className="form-title">{`Customer Login`}</div>
          <div className="form-desc">Enter your credentials to continue</div>
          {errorBanner}
        </div>
        <div className="form-fields">
          <FormProvider {...useFormMethods}>
            <MNFormInput {...emailField} />

            <div className="mn-policies-container text-center dark">
              Can't log in?{" "}
              <span
                className="highlight-text"
                onClick={() => {
                  goTo(ROUTES_URL.loginCredentials);
                }}
              >
                Get help
              </span>
            </div>
            <MNButton
              className="contact-btn-submit"
              disabled={hasEmptyFields}
              onClick={handleSubmit(onSubmit)}
              isFormComponent
            >
              Log in as Customer
            </MNButton>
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
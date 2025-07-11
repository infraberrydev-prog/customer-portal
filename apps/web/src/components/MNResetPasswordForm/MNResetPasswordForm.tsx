import { FC, memo, useEffect, useMemo, useState } from "react";
import "./MNResetPasswordForm.scss";
import { IonIcon } from "@ionic/react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "../forms/MNFormInput/MNFormInput";
import { checkmarkCircleOutline } from "ionicons/icons";
import { MNButton } from "../MNButton/MNButton";
import { isEmpty, every, isUndefined } from "lodash";
// import { RENDER_PAGE } from "../../pages/Landing/ResetPassword/config";
// import { useResetPwdStore } from "../../pages/Landing/ResetPassword/useResetPwdStore";
import { getApiErrorMsg, useBreakpoint } from "../../utils/global";
// import ConfirmDialog from "pages/Landing/ResetPassword/ConfirmDialog/ConfirmDialog";
// import { useMNDialogStore } from "components/MNDialog/store";
import { useFormsStore } from "../../stores/global/forms";
// import {
// updateUserPassword,
// updateUserCurrentPassword,
// } from "../../services/auth";
import { showToast } from "../MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";

export type ResetPasswordFormTypes = "reset" | "setup" | "change";

interface iResetPwdForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface iConditions {
  condition: number;
  valid: boolean;
  label: string;
  pattern: RegExp;
}

interface iMNResetPasswordForm {
  type: ResetPasswordFormTypes;
  emailAddress: string;
  changeToken?: string;
}

const MNResetPasswordForm: FC<iMNResetPasswordForm> = ({
  type,
  emailAddress,
  changeToken,
}) => {
  // const { setRenderPage } = useResetPwdStore();
  // const { showDialog } = useMNDialogStore();
  const isResetPassword = type === "reset";
  const breakpoint = useBreakpoint();

  const [conditions, setConditions] = useState<iConditions[]>([
    {
      condition: 1,
      valid: false,
      label: "An uppercase character",
      pattern: /(?=.*[A-Z])/,
    },
    {
      condition: 2,
      valid: false,
      label: "A lowercase character",
      pattern: /(?=.*[a-z])/,
    },
    {
      condition: 3,
      valid: false,
      label: "A number",
      pattern: /(?=.*[0-9])/,
    },
    {
      condition: 4,
      valid: false,
      label: "8 characters minimum",
      pattern: /^(?=.*\w).{8,}$/,
    },
    {
      condition: 2,
      valid: false,
      label:
        "A special character (acceptable characters: ! @ # $ % ^ & * - _ . ,)",
      pattern: /(?=.*[!@#$%^&*\-_.,])/,
    },
  ]);
  const useFormMethods = useForm<iResetPwdForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch, trigger, clearErrors } = useFormMethods;

  const currentPasswordField: MNFormInputProps = {
    label: "Current Password",
    name: "currentPassword",
    type: "password",
    placeholder: "Current Password",
    showPasswordHelper: true,
  };

  const newPasswordField: MNFormInputProps = {
    label: "New Password",
    name: "newPassword",
    type: "password",
    placeholder: "New Password",
    showPasswordHelper: true,
    onKeyUp: () => {
      if (confirmPassword) trigger("confirmPassword");
    },
  };

  const confirmPasswordField: MNFormInputProps = {
    label: "Confirm Password",
    name: "confirmPassword",
    type: "password",
    placeholder: "Confirm Password",
    showPasswordHelper: true,
    rules: {
      validate: (val: string) => {
        if (newPassword != val) {
          return "Password does not match";
        }
      },
    },
  };

  const currentPassword = watch("currentPassword");
  const newPassword = watch("newPassword");
  const confirmPassword = watch("confirmPassword");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty =
      (type === "change" && isEmpty(currentPassword)) ||
      isEmpty(newPassword) ||
      isEmpty(confirmPassword) ||
      !every(conditions, (con) => con.valid) ||
      newPassword != confirmPassword;
    return fieldsEmpty;
  }, [currentPassword, newPassword, confirmPassword, conditions]);

  useEffect(() => {
    if (isEmpty(confirmPassword) && isEmpty(newPassword)) {
      clearErrors("confirmPassword");
    }
  }, [confirmPassword, newPassword]);

  useEffect(() => {
    if (!isUndefined(newPassword)) {
      setConditions(
        conditions.map((item) => {
          return { ...item, valid: item.pattern.test(newPassword) };
        })
      );
    }
  }, [newPassword]);

  const { setFormLoading, formLoading } = useFormsStore();

  const onSubmit: SubmitHandler<iResetPwdForm> = async (data) => {
    console.log(data);
    setFormLoading(true);
    // TODO: no change password. ORY sso now.
    try {
      if (type == "change") {
        // const response = await updateUserCurrentPassword({
        //   email: emailAddress,
        //   newPassword: data.newPassword,
        //   currentPassword: data.currentPassword,
        // });
        // if (response && response.success) {
        //   showDialog({
        //     dialogComponent: <ConfirmDialog />,
        //     hideCloseBtn: true,
        //   });
        // }
      } else if (changeToken) {
        // const response = await updateUserPassword({
        //   changeToken,
        //   password: data.newPassword,
        // });
        // if (response && response.success) {
        //   showDialog({
        //     dialogComponent: <ConfirmDialog />,
        //     hideCloseBtn: true,
        //   });
        // }
      } else {
        showToast("error", {
          message: "Please Try again, or change the password request.",
        });
      }
      setFormLoading(false);
    } catch (error) {
      // console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
      setFormLoading(false);
    }
  };

  return type !== "change" ? (
    <div
      className={`mn-reset-pwd-form-card ${breakpoint} mn-card secondary mn-border-color`}
    >
      <div className="form-title-desc dark">
        <div className="form-title">
          {isResetPassword ? "Set a new password" : "Welcome to Mediflex!"}
        </div>
        <div className="form-desc">
          {isResetPassword ? (
            <>
              Enter a new password for <br />
              <span className="form-email">{emailAddress}.</span>
            </>
          ) : (
            <>Secure your Mediflex account with a new password.</>
          )}
        </div>
      </div>
      <div className="form-fields">
        {!isResetPassword && (
          <div className="mn-reset-pwd-form-title">Set New Password</div>
        )}
        <FormProvider {...useFormMethods}>
          <MNFormInput {...newPasswordField} />
          <MNFormInput {...confirmPasswordField} />
          <div className="form-validation">
            {conditions.map((con, index) => (
              <div
                className={`validation-item ${con.valid ? "valid" : "invalid"}`}
                key={index}
              >
                <IonIcon
                  icon={checkmarkCircleOutline}
                  className="validation-item-icon"
                  size="large"
                />
                <span>{con.label}</span>
              </div>
            ))}
          </div>
          <MNButton
            className="mn-reset-password-submit"
            disabled={hasEmptyFields}
            onClick={handleSubmit(onSubmit)}
            isFormComponent
          >
            {isResetPassword ? "Set New Password" : "Update Password"}
          </MNButton>
        </FormProvider>
      </div>
    </div>
  ) : (
    <div
      className={`mn-reset-pwd-form-card ${breakpoint} change-password mn-card secondary mn-border-color`}
    >
      <div className="form-fields">
        <FormProvider {...useFormMethods}>
          <MNFormInput {...currentPasswordField} />
          <MNFormInput {...newPasswordField} />
          <MNFormInput {...confirmPasswordField} />
          <div className="form-validation">
            {conditions.map((con, index) => (
              <div
                className={`validation-item ${
                  con.valid ? "valid" : "invalid"
                } ion-no-padding ion-no-margin`}
                key={index}
              >
                <IonIcon
                  icon={checkmarkCircleOutline}
                  className="validation-item-icon"
                  size="large"
                />
                <span>{con.label}</span>
              </div>
            ))}
          </div>
          <MNButton
            className="mn-reset-password-submit change-password"
            disabled={hasEmptyFields || formLoading}
            onClick={handleSubmit(onSubmit)}
            isFormComponent
          >
            Update Password
          </MNButton>
        </FormProvider>
      </div>
    </div>
  );
};

export default memo(MNResetPasswordForm);

import { IonLabel } from "@ionic/react";
import "./DetailsForm.scss";
import {
  DEFAULT_NO_VALUE,
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { GENDER_CONFIG, GenderType } from "types/Global/constants";
import dayjs from "dayjs";
import {
  DEFAULT_DATE_FORMAT,
  DEFAULT_NAME_PATTERN,
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  SUFFIX_EXTN_PATTERN,
  getMaxLengthValidationMsg,
  getMinLengthValidationMsg,
} from "utils/lib/validations";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "components/MNButton/MNButton";
import { RENDER_PAGE } from "../config";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { shallow } from "zustand/shallow";
import { useFormsStore } from "stores/global/forms";
import { AxiosError } from "axios";
import { useAuthStore } from "stores/global/auth";
import { useMemo, useState } from "react";
import MNNotifCard from "components/MNNotifCard/MNNotifCard";
import { iFormSearchDropdownProps } from "../../../../types/Global/global";
import { useVerifyProfileStore } from "../store";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";
import {
  MNFormCheckbox,
  MNFormCheckboxProps,
} from "../../../../components/forms/MNFormCheckbox/MNFormCheckbox";
import {
  MNFormDateInputV2,
  MNFormDateInputV2Props,
} from "../../../../components/forms/MNFormDateInputV2/MNFormDateInputV2";
import { verifyMembers } from "../../../../services/members";

export interface iDetailsForm {
  firstName: string;
  lastName: string;
  middleName?: string;
  extensionName?: string;
  gender: iFormSearchDropdownProps;
  dateOfBirth: number;
  chkTerms: boolean;
}

const MAIN_WEB_URL = import.meta.env.VITE_MAIN_WEB_URL;

const DetailsForm = () => {
  const { setFormLoading } = useFormsStore();
  const { goTo } = useNavigateAnimation();
  const { setRenderPage, setInitialProfileDetails } = useVerifyProfileStore(
    (store) => {
      return {
        setRenderPage: store.setRenderPage,
        setInitialProfileDetails: store.setInitialProfileDetails,
      };
    },
    shallow
  );
  const breakpoint = useBreakpoint();

  const useFormMethods = useForm<iDetailsForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, watch } = useFormMethods;

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "Enter First Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("first name"),
    },
    showRequiredMarker: true,
  };
  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    placeholder: "Enter Last Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("last name"),
    },

    showRequiredMarker: true,
  };

  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middleName",
    type: "text",
    placeholder: "Enter Middle Name",
    showRequiredMarker: true,
    noInputChck: true,
    noInputChckDescription: "No Middle Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("middle name"),
    },
  };

  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extensionName",
    type: "text",
    placeholder: "Jr., Sr., I, II, III, etc. ",
    showOptionalMarker: true,
    maxlength: 3,
    rules: {
      maxLength: {
        value: 3,
        message: getMaxLengthValidationMsg(3),
      },
      minLength: {
        value: 1,
        message: getMinLengthValidationMsg(1),
      },
      ...SUFFIX_EXTN_PATTERN("extension / suffix"),
    },
  };

  const genderField: MNFormSelectInputProps = {
    label: "Gender",
    name: "gender",
    type: "text",
    placeholder: "Select Gender",
    selectOptions: Object.entries(GENDER_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Select gender",
    },
    showRequiredMarker: true,
  };
  const max21yrsOldDate = new Date(
    dayjs().subtract(18, "year").format(DEFAULT_DATE_FORMAT)
  );

  const dateOfBirthField: MNFormDateInputV2Props = {
    label: "Date of Birth",
    name: "dateOfBirth",
    max: max21yrsOldDate,
    rules: {
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };
  const { authUser } = useAuthStore();
  console.log("authUser --- ", authUser);
  const [errorMsg, setErrorMsg] = useState<null | string>(null);
  const onSubmit: SubmitHandler<iDetailsForm> = async (data) => {
    console.log(DEFAULT_NO_VALUE.replace("/", ""));
    try {
      setFormLoading(true);
      setErrorMsg(null);
      const payload = {
        firstName: data.firstName,
        middleName:
          data.middleName && data.middleName === DEFAULT_NO_VALUE
            ? DEFAULT_NO_VALUE.replace("/", "")
            : data.middleName
            ? data.middleName
            : DEFAULT_NO_VALUE.replace("/", ""),
        lastName: data.lastName,
        suffix: data.extensionName ?? "",
        gender: data.gender.value as GenderType,
        dateOfBirth: dayjs(data.dateOfBirth).format("DD-MMM-YYYY"),
      };
      console.log(payload);
      const response = await verifyMembers(payload);
      console.log("GET member -- response -- ", response);
      if (response && response.status && response.data) {
        setFormLoading(false);
        setInitialProfileDetails({
          isCompleted: response.data.isCompleted,
          currentStep: response.data.currentStep,
          memberProfile: response.data.memberProfile,
        });
        setRenderPage(RENDER_PAGE.confirm);
      }
    } catch (error) {
      console.log("onSubmit -- ", error);
      setFormLoading(false);
      const respErrorMsg = getApiErrorMsg(error as AxiosError);
      setErrorMsg(respErrorMsg);
    }
  };

  const chkTermsField: MNFormCheckboxProps = {
    label: "",
    name: "chkTerms",
    className: "verify-consent-chkbox ion-no-padding ion-no-margin",
  };
  const watchCheckTerms = watch("chkTerms");

  const isDisabledConfirm = useMemo(() => {
    return !watchCheckTerms;
  }, [watchCheckTerms]);
  const formValues = watch();
  const isFormValid =
    !isDisabledConfirm &&
    formValues.firstName &&
    formValues.middleName &&
    formValues.lastName &&
    formValues.gender &&
    formValues.dateOfBirth;

  return (
    <div className={`details-container ${breakpoint}`}>
      <div className="mn-flex column item-center">
        <IonLabel className="mn-text title">Verify Your Account</IonLabel>
        <IonLabel className="mn-text description">
          Enter your credentials to verify your
        </IonLabel>
        <IonLabel className="mn-text description">
          Mediflex account and continue setting up your Member Profile.
        </IonLabel>
      </div>
      {errorMsg && <MNNotifCard notifMsg={errorMsg} notifType="error" />}
      <FormProvider {...useFormMethods}>
        <div className="fields-container">
          <div className="field-row">
            <MNFormInput {...firstNameField} isFormComponent />
            <MNFormInput {...lastNameField} isFormComponent />
          </div>
          <div className="field-row">
            <MNFormInput {...middleNameField} isFormComponent />
            <MNFormInput {...extensionNameField} isFormComponent />
          </div>
          <div className="field-row">
            <MNFormSelectInput {...genderField} isFormComponent />
            <MNFormDateInputV2 {...dateOfBirthField} isFormComponent />
          </div>
        </div>
        <div className="verify-consent-ctnr">
          <div className="verify-consent-chk-ctnr">
            <FormProvider {...useFormMethods}>
              <div className="verify-chk-lbl-ctnr">
                <MNFormCheckbox {...chkTermsField} />
                <IonLabel className="verify-consent-text">
                  By providing your personal information, you consent to its
                  collection, use, processing, and storage in accordance with
                  the provisions of the Data Privacy Act of 2012 and the
                  platform’s{" "}
                  <a
                    className="text-terms-policy"
                    href={`${MAIN_WEB_URL}terms-and-conditions`}
                    target="_blank"
                  >
                    Terms & Condition
                  </a>{" "}
                  and{" "}
                  <a
                    className="text-terms-policy"
                    href={`${MAIN_WEB_URL}privacy-policy`}
                    target="_blank"
                  >
                    Data Privacy Policy
                  </a>
                  .
                </IonLabel>
              </div>
            </FormProvider>
          </div>
        </div>
        <div className="mn-flex column gap-8">
          <MNButton
            disabled={!isFormValid}
            onClick={handleSubmit(onSubmit)}
            isFormComponent
          >
            Proceed
          </MNButton>
          <IonLabel>
            Already a verified user?{" "}
            <span
              className="mn-redirect-link"
              onClick={() => {
                goTo(ROUTES_URL.logIn);
              }}
            >
              Log in
            </span>
          </IonLabel>
        </div>
      </FormProvider>
    </div>
  );
};

export default DetailsForm;

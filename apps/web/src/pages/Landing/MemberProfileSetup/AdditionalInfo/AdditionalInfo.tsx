import "./AdditionalInfo.scss";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_NAME_PATTERN,
} from "utils/lib/validations";
import {
  DEFAULT_NO_VALUE,
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { useMemberProfileSetupStore } from "../store";
import { RENDER_PAGE } from "../config";
import { useEffect } from "react";
import { AxiosError } from "axios";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { useFormsStore } from "../../../../stores/global/forms";
import { shallow } from "zustand/shallow";
import {
  saveAdditionalInfo,
  validateUserEmailExists,
} from "../../../../services/members";
import { queryClient } from "../../../../routes/RouterQuery";
import { isEmpty, isNull } from "lodash";
import {
  emailValidateChars,
  emailValidation,
  formatToTitleCase,
} from "../../../../utils/lib/common";
import { parsedNoValueField } from "../../../../components/forms/MNFormInput/util";

export interface iAdditionalDetailsForm {
  motherFirstName: string;
  motherLastName: string;
  motherMiddleName?: string;
  personalEmail: string;
  mobileNumber: string;
}

const AdditionalInfo = () => {
  const breakpoint = useBreakpoint();
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const { setFormLoading } = useFormsStore();
  const {
    additionalInfoDetails,
    setAdditionalInfoDetails,
    memberProfileDetails,
  } = useMemberProfileSetupStore((store) => {
    return {
      additionalInfoDetails: store.additionalInfoDetails,
      setAdditionalInfoDetails: store.setAdditionalInfoDetails,
      memberProfileDetails: store.memberProfileDetails,
    };
  }, shallow);

  const useFormMethods = useForm<iAdditionalDetailsForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, formState, watch, resetField } = useFormMethods;

  const motherFirstNameField: MNFormInputProps = {
    label: "Mother's Maiden First Name",
    name: "motherFirstName",
    type: "text",
    placeholder: "Enter Mother's Maiden First Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("mother's maiden first name"),
    },
    showRequiredMarker: true,
  };

  const motherMiddleNameField: MNFormInputProps = {
    label: "Mother's Maiden Middle Name",
    name: "motherMiddleName",
    type: "text",
    placeholder: "Enter Mother's Maiden Middle Name",
    showRequiredMarker: true,
    noInputChck: true,
    noInputChckDescription: "No Middle Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("mother's maiden middle name"),
    },
  };

  const motherLastNameField: MNFormInputProps = {
    label: "Mother's Maiden Last Name",
    name: "motherLastName",
    type: "text",
    placeholder: "Enter Mother's Maiden Last Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("mother's maiden last name"),
    },
    showRequiredMarker: true,
  };

  const emailField: MNFormInputProps = {
    label: "Personal Email Address",
    sublabel:
      "Please use a Gmail account (personal @gmail.com or Google Workspace email)",
    name: "personalEmail",
    type: "text",
    placeholder: "email@domain.ph",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      pattern: emailValidation(),
      validate: async (value: string) => {
        if (
          emailValidateChars(value) === true &&
          formState.defaultValues?.personalEmail !== value
        ) {
          try {
            const respEmailValidate = await validateUserEmailExists({
              email: value,
            });
            if (
              respEmailValidate.data.isExists &&
              respEmailValidate.data.status.success
            ) {
              return respEmailValidate.data.status.message;
            }
          } catch (error) {
            // silent error - api returns not found
            console.log(error);
          }
        } else {
          return emailValidateChars(value);
        }
      },
    },
    showRequiredMarker: true,
  };

  const mobileField: MNFormInputProps = {
    label: "Personal Mobile Number",
    name: "mobileNumber",
    type: "tel",
    prefix: "+63",
    rules: {
      required: "This field is required",
      minLength: {
        value: 10,
        message: "Invalid contact number",
      },
    },
    showRequiredMarker: true,
  };

  const onSubmit: SubmitHandler<iAdditionalDetailsForm> = async (data) => {
    try {
      setFormLoading(true);
      if (
        memberProfileDetails &&
        memberProfileDetails.memberProfile.profile &&
        memberProfileDetails.memberProfile.profile.personal
      ) {
        const payload = {
          memberExternalID: memberProfileDetails.memberProfile.profile.id,
          currentStepNumber: RENDER_PAGE.stepTwo,
          motherMaidenFirstName: formatToTitleCase(data.motherFirstName),
          motherMaidenMiddleName: formatToTitleCase(data.motherMiddleName),
          motherMaidenLastName: formatToTitleCase(data.motherLastName),
          personalEmailAddress: data.personalEmail.toLowerCase(),
          personalMobileNumber: data.mobileNumber,
        };
        const response = await saveAdditionalInfo(payload);
        if (response && response.status.success) {
          queryClient.invalidateQueries({
            queryKey: ["GET_MEMBER_PROFILE_DETAILS"],
          });
          setAdditionalInfoDetails(data);
          setCurrentSteps(RENDER_PAGE.stepThree);
        }
        setFormLoading(false);
      }
    } catch (error) {
      // console.log("handleSubmitESignature -- error -- ", error);
      const errorMsg = getApiErrorMsg(error as AxiosError);
      showToast("error", {
        message: errorMsg,
      });
      setFormLoading(false);
    }
  };

  useEffect(() => {
    resetField("motherFirstName", {
      defaultValue:
        memberProfileDetails &&
        memberProfileDetails.memberProfile.profile.personal.motherFirstName
          ? formatToTitleCase(
              memberProfileDetails.memberProfile.profile.personal
                .motherFirstName
            )
          : formatToTitleCase(additionalInfoDetails?.motherFirstName),
    });
    resetField("motherMiddleName", {
      defaultValue: parsedNoValueField(
        memberProfileDetails &&
          !isNull(
            memberProfileDetails?.memberProfile.profile.personal
              .motherMiddleName
          )
          ? formatToTitleCase(
              memberProfileDetails.memberProfile.profile.personal
                .motherMiddleName
            )
          : formatToTitleCase(additionalInfoDetails?.motherMiddleName)
          ? formatToTitleCase(additionalInfoDetails?.motherMiddleName)
          : DEFAULT_NO_VALUE
      ),
    });
    resetField("motherLastName", {
      defaultValue:
        memberProfileDetails &&
        memberProfileDetails.memberProfile.profile.personal.motherLastName
          ? formatToTitleCase(
              memberProfileDetails.memberProfile.profile.personal.motherLastName
            )
          : formatToTitleCase(additionalInfoDetails?.motherLastName),
    });
    resetField("personalEmail", {
      defaultValue:
        memberProfileDetails &&
        memberProfileDetails.memberProfile.profile.personal.email
          ? memberProfileDetails.memberProfile.profile.personal.email
          : additionalInfoDetails?.personalEmail,
    });
    resetField("mobileNumber", {
      defaultValue:
        memberProfileDetails &&
        memberProfileDetails.memberProfile.profile.personal.contactNumber
          ? memberProfileDetails.memberProfile.profile.personal.contactNumber
          : additionalInfoDetails?.mobileNumber,
    });
  }, [memberProfileDetails, memberProfileDetails?.memberProfile]);

  const watchForms = watch();
  const isValid =
    watchForms.mobileNumber &&
    watchForms.motherFirstName &&
    watchForms.motherLastName &&
    !isEmpty(watchForms.motherMiddleName) &&
    watchForms.personalEmail;

  if (currentSteps !== RENDER_PAGE.stepTwo) return;
  return (
    <div className={`step-2-card ${breakpoint}`}>
      <div className="form-title-desc dark">
        {/* <IonLabel className="form-title"> Member Profile Setup </IonLabel> */}
        <IonLabel className="form-title"> Profile Setup </IonLabel>
        <IonLabel className="form-desc">
          Complete your additional information.
        </IonLabel>
      </div>
      <FormProvider {...useFormMethods}>
        <div className="fields-title-cont">
          <div className="fields-title">
            <IonLabel> Mother's Maiden Name </IonLabel>
          </div>
          <div className="fields-container">
            <MNFormInput {...motherFirstNameField} />
            <span className="mother-middle-name">
              <MNFormInput {...motherMiddleNameField} />
            </span>
            <MNFormInput {...motherLastNameField} />
          </div>
        </div>
        <div className="fields-title-cont">
          <div className="fields-title">
            <IonLabel> Member Contact Details </IonLabel>
          </div>
          <div className="fields-container member-contact-details">
            <MNFormInput {...emailField} />
            <MNFormInput {...mobileField} />
          </div>
        </div>
        <div className="mn-flex row gap-8">
          <MNButton
            fill="outline"
            color="primary"
            onClick={() => setCurrentSteps(RENDER_PAGE.stepOne)}
            isFormComponent
          >
            Previous
          </MNButton>
          <MNButton
            disabled={!isEmpty(formState.errors) || !isValid}
            onClick={() => {
              handleSubmit(onSubmit)();
            }}
            isFormComponent
          >
            Next
          </MNButton>
        </div>
      </FormProvider>
    </div>
  );
};

export default AdditionalInfo;

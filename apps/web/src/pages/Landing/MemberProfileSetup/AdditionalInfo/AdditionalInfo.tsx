import "./AdditionalInfo.scss";
import { useEffect } from "react";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  emailValidateChars,
  emailValidation,
  formatToTitleCase,
} from "utils/lib/common";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { isEmpty, isNull } from "lodash";
import { parsedNoValueField } from "components/forms/MNFormInput/util";
import { queryClient } from "routes/RouterQuery";
import {
  saveAdditionalInfo,
  validateUserEmailExists,
} from "services/members";
import { shallow } from "zustand/shallow";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useAuthStore } from "stores/global/auth";
import { useFormsStore } from "stores/global/forms";
import { useMemberProfileSetupStore } from "../store";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { AxiosError } from "axios";
import { MemberInfoFormProps } from "utils/forms/memberInfo";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
} from "utils/lib/validations";
import {
  DEFAULT_NO_VALUE,
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { RENDER_PAGE } from "../config";

export interface iAdditionalDetailsForm {
  motherMaidenFirstName: string;
  motherMaidenLastName: string;
  motherMaidenMiddleName?: string;
  personalEmail: string;
  mobileNumber: string;
}

const AdditionalInfo = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();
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
  const memberFormProps = MemberInfoFormProps();

  const emailField: MNFormInputProps = {
    label: "Personal Email Address",
    sublabel: authUser?.canRefer ?
      "Please use a Gmail account (personal @gmail.com or Google Workspace email)" : "",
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
          motherMaidenFirstName: formatToTitleCase(data.motherMaidenFirstName),
          motherMaidenMiddleName: formatToTitleCase(data.motherMaidenMiddleName),
          motherMaidenLastName: formatToTitleCase(data.motherMaidenLastName),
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
    resetField("motherMaidenFirstName", {
      defaultValue:
        memberProfileDetails &&
        memberProfileDetails.memberProfile.profile.personal.motherFirstName
          ? formatToTitleCase(
              memberProfileDetails.memberProfile.profile.personal
                .motherFirstName
            )
          : formatToTitleCase(additionalInfoDetails?.motherMaidenFirstName),
    });
    resetField("motherMaidenMiddleName", {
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
          : formatToTitleCase(additionalInfoDetails?.motherMaidenMiddleName)
          ? formatToTitleCase(additionalInfoDetails?.motherMaidenMiddleName)
          : DEFAULT_NO_VALUE
      ),
    });
    resetField("motherMaidenLastName", {
      defaultValue:
        memberProfileDetails &&
        memberProfileDetails.memberProfile.profile.personal.motherLastName
          ? formatToTitleCase(
              memberProfileDetails.memberProfile.profile.personal.motherLastName
            )
          : formatToTitleCase(additionalInfoDetails?.motherMaidenLastName),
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
    watchForms.motherMaidenFirstName &&
    watchForms.motherMaidenLastName &&
    !isEmpty(watchForms.motherMaidenMiddleName) &&
    watchForms.personalEmail;

  if (currentSteps !== RENDER_PAGE.stepTwo) return;
  return (
    <div className={`step-2-card ${breakpoint}`}>
      <div className="form-title-desc dark">
        <IonLabel className="form-title"> Member Profile Setup </IonLabel>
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
            <MNFormInput {...memberFormProps.motherFirstNameField} />
            <span className="mother-middle-name">
              <MNFormInput {...memberFormProps.motherMiddleNameField} />
            </span>
            <MNFormInput {...memberFormProps.motherLastNameField} />
          </div>
        </div>
        <div className="fields-title-cont">
          <div className="fields-title">
            <IonLabel> Member Contact Details </IonLabel>
          </div>
          <div className="fields-content">
            <IonLabel> This will be the information you use to log in to your Mediflex account. </IonLabel>
          </div>
          <div className="fields-container member-contact-details">
            <MNFormInput {...emailField} />
            <MNFormInput {...memberFormProps.mobileNumberField} />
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

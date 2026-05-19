import "./DetailsForm.scss";
import { useMemo, useState } from "react";
import { IonLabel } from "@ionic/react";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { iFormSearchDropdownProps } from "types/Global/global";
import { shallow } from "zustand/shallow";
import { useAppSettingsStore } from "stores/global/appSettings";
import { useFormsStore } from "stores/global/forms";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useVerifyProfileStore } from "../store";
import { verifyMembers } from "services/members";
import {
  DEFAULT_NO_VALUE,
  MNFormInput,
} from "components/forms/MNFormInput/MNFormInput";
import { RENDER_PAGE } from "../config";
import { AxiosError } from "axios";
import { GenderType } from "types/Global/constants";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MemberInfoFormProps } from "utils/forms/memberInfo";
import { MNButton } from "components/MNButton/MNButton";
import { MNFormDateInputV2, MNFormDateInputV2Props } from "components/forms/MNFormDateInputV2/MNFormDateInputV2";
import { MNFormSelectInput } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import ROUTES_URL from "routes/constants/routes";
import dayjs from "dayjs";
import MNNotifCard from "components/MNNotifCard/MNNotifCard";
import MNVerifyConsent from "components/MNVerifyConsent/MNVerifyConsent";

export interface iDetailsForm {
  firstName: string;
  lastName: string;
  middleName?: string;
  extensionName?: string;
  gender: iFormSearchDropdownProps;
  dateOfBirth: number;
  corporateId?: string;
  chkTerms: boolean;
}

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
  const { isMyHealth } = useSubdomainStore();
  const { validSubDomain } = useSubdomainValidator();
  const { appSettings } = useAppSettingsStore();

  const memberFormProps = MemberInfoFormProps();
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iDetailsForm>({
    mode: "all",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch } = useFormMethods;

  const [errorMsg, setErrorMsg] = useState<null | string>(null);
  const onSubmit: SubmitHandler<iDetailsForm> = async (data) => {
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
        // ...(isMyHealth && { corporateId: data.corporateId }),    // TODO: uncomment once deployed on BE
        ...(validSubDomain && { payorCode: appSettings?.subdomain || "", }),
      };
      const response = await verifyMembers(payload);
      if (response && response.status && response.data) {
        setFormLoading(false);
        setInitialProfileDetails({
          isCompleted: response.data.isCompleted,
          isVerified: response.data.isVerified,
          isConfirmed: response.data.isConfirmed,
          currentStep: response.data.currentStep,
          memberProfile: response.data.memberProfile,
        });
        setRenderPage(RENDER_PAGE.confirm);
      }
    } catch (error) {
      // console.log("onSubmit -- ", error);
      setFormLoading(false);
      const respErrorMsg = getApiErrorMsg(error as AxiosError);
      setErrorMsg(respErrorMsg);
    }
  };

  const watchCheckTerms = watch("chkTerms");

  const isDisabledConfirm = useMemo(() => {
    return !watchCheckTerms;
  }, [watchCheckTerms]);
  const formValues = watch();
  const isFormValid =
    !isDisabledConfirm &&
    (isMyHealth && formValues.corporateId)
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
        <div className="fields-container">   {/* Todo: Uncomment after May 20 release */}
          {/* {isMyHealth && (
            <div className="field-row">
              <MNFormInput {...memberFormProps.corporateIdField} isFormComponent />
            </div>
          )} */}
          <div className="field-row">
            <MNFormInput {...memberFormProps.firstNameField} isFormComponent />
            <MNFormInput {...memberFormProps.lastNameField} isFormComponent />
          </div>
          <div className="field-row">
            <MNFormInput {...memberFormProps.middleNameField} isFormComponent />
            <MNFormInput {...memberFormProps.extensionNameField} isFormComponent />
          </div>
          <div className="field-row">
            <MNFormSelectInput {...memberFormProps.genderField} isFormComponent />
            <MNFormDateInputV2 
              {...memberFormProps.dateOfBirthField as MNFormDateInputV2Props} 
              isFormComponent 
            />
          </div>
        </div>
        <MNVerifyConsent useFormMethods={useFormMethods} />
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

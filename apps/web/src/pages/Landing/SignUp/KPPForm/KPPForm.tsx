import { IonLabel } from "@ionic/react";
import { shallow } from "zustand/shallow";
import "./KPPForm.scss";
import { useBreakpoint } from "../../../../utils/global";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { MNButton } from "../../../../components/MNButton/MNButton";
import {
  MNFormRadioBox,
  MNFormRadioBoxProps,
} from "components/forms/MNFormRadioBox/MNFormRadioBox";
import { useEffect } from "react";
import { useSignUpStore } from "../useSignUpStore";
import { RENDER_PAGE } from "../config";
import { RENDER_KPP_PAGE } from "pages/Landing/MemberKppSignUp/config";
import KPPBanner from "./KPPBanner/KPPBanner";
import DependentInformation from "./DependentInformation";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningDialog from "../WarningDialog/WarningDialog";
import {
  iSearchSelectOptions,
  MNFormSearchAutoComplete,
  MNFormSearchAutoCompleteProps,
} from "../../../../components/forms/MNFormSearchSelectInput/MNFormSearchAutoComplete";
import { useAuthStore } from "stores/global/auth";
import { isEmpty } from "lodash";
import {
  KPP_MEMBER_TYPE_CONFIG,
  KPP_REGISTRATION_TYPE_CONFIG,
} from "../../../../types/Global/constants";

export interface iDependent {
  firstName?: string;
  lastName?: string;
  middleName?: string;
  extensionName?: string;
  firstPackage?: iSearchSelectOptions;
  secondPackage?: iSearchSelectOptions;
}

export interface iKPPForm {
  philHealthId: string;
  memberType: string;
  registrationType: string;
  previousPackage?: iSearchSelectOptions;
  firstPackage: iSearchSelectOptions;
  secondPackage: iSearchSelectOptions;
  dependents?: iDependent[];
}

export const PACKAGE_PROVIDER = [
  { id: 1, name: "The Medical City - Makati" },
  { id: 2, name: "Hi-Precision Diagnostics - Bulacan" },
  { id: 3, name: "MyHealth Clinic - Quezon City" },
];

const KPPForm = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore(); // this is for from member registration (need authenticated)
  const { showDialog } = useMNDialogStore();
  const [setKppFormValues, setRenderPage, kppFormValues] = useSignUpStore(
    (store) => [
      store.setKppFormValues,
      store.setRenderPage,
      store.kppFormValues,
    ],
    shallow
  );
  const useFormMethods = useForm<iKPPForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      ...kppFormValues,
    },
  });
  const { handleSubmit, watch, setValue, formState } = useFormMethods;
  const philHealthField: MNFormInputProps = {
    label: "PhilHealth Identification Number",
    name: "philHealthId",
    type: "text",
    placeholder: "00-000000000-0",
    rules: {
      required: "This is required.",
      pattern: {
        value: /^\d{2}-\d{9}-\d$/,
        message:
          "Invalid format. Use numbers and dash (-) only, ex: 00-000000000-0",
      },
    },
    showRequiredMarker: true,
  };

  const membershipField: MNFormRadioBoxProps = {
    radioOption: Object.entries(KPP_MEMBER_TYPE_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    label: "Member Type",
    name: "memberType",
    className: "ion-no-padding ion-no-margin kkp-radio-group",
    rules: {
      required: "This is required.",
    },
    showRequiredMarker: true,
  };

  const registrationField: MNFormRadioBoxProps = {
    radioOption: Object.entries(KPP_REGISTRATION_TYPE_CONFIG).map(
      ([key, value]) => {
        return {
          value: value.id,
          key: key,
          label: value.name,
        };
      }
    ),
    label: "Registration Type",
    name: "registrationType",
    className: "ion-no-padding ion-no-margin kkp-radio-group",
    rules: {
      required: "This is required.",
    },
    showRequiredMarker: true,
  };

  const previousPackageField: MNFormSearchAutoCompleteProps = {
    label: "Previous Konsulta Package Provider (KPP)",
    name: "previousPackage",
    placeholder: "Provider Name",
    selectOptions: Object.entries(PACKAGE_PROVIDER).map(([key, value]) => {
      return {
        value: value.name,
        key: key,
        label: value.name,
        onSearch: async (query: string) => {
          // Simulate an API call
          return new Promise((resolve) =>
            setTimeout(() => {
              const results = Object.entries(PACKAGE_PROVIDER)
                .map(([key, value]) => {
                  return {
                    value: value.name,
                    key: key,
                    label: value.name,
                  };
                })
                .filter((item) =>
                  item.label.toLowerCase().includes(query.toLowerCase())
                );
              resolve(results);
            }, 500)
          );
        },
      };
    }),
  };

  const firstPackageField: MNFormSearchAutoCompleteProps = {
    label: "1st Choice of Konsulta Package Provider (KPP)",
    name: "firstPackage",
    placeholder: "Provider Name",
    selectOptions: Object.entries(PACKAGE_PROVIDER).map(([key, value]) => {
      return {
        value: value.name,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Please provider Name",
    },
    showRequiredMarker: true,
    onSearch: async (query: string) => {
      // Simulate an API call
      return new Promise((resolve) =>
        setTimeout(() => {
          const results = Object.entries(PACKAGE_PROVIDER)
            .map(([key, value]) => {
              return {
                value: value.name,
                key: key,
                label: value.name,
              };
            })
            .filter((item) =>
              item.label.toLowerCase().includes(query.toLowerCase())
            );
          resolve(results);
        }, 500)
      );
    },
  };

  const secondPackageField: MNFormSearchAutoCompleteProps = {
    label: "2nd Choice of Konsulta Package Provider (KPP)",
    name: "secondPackage",
    placeholder: "Provider Name",
    selectOptions: Object.entries(PACKAGE_PROVIDER).map(([key, value]) => {
      return {
        value: value.name,
        key: key,
        label: value.name,
      };
    }),
    onSearch: async (query: string) => {
      // Simulate an API call
      return new Promise((resolve) =>
        setTimeout(() => {
          const results = Object.entries(PACKAGE_PROVIDER)
            .map(([key, value]) => {
              return {
                value: value.name,
                key: key,
                label: value.name,
              };
            })
            .filter((item) =>
              item.label.toLowerCase().includes(query.toLowerCase())
            );
          resolve(results);
        }, 500)
      );
    },
  };

  const onSubmit: SubmitHandler<iKPPForm> = (data) => {
    console.log("data --- ", data);
    const renderPage = authUser ? RENDER_KPP_PAGE : RENDER_PAGE;
    try {
      setKppFormValues(data);
      setRenderPage(renderPage.summary);
    } catch (error) {
      console.log("onSubmit -- ", error);
    }
  };

  const watchRegistrationType = watch("registrationType");
  const watchMemberType = watch("memberType");

  useEffect(() => {
    if (watchRegistrationType != "Transfer of KPP") {
      setValue("previousPackage", undefined);
    }
  }, [watchRegistrationType]);

  // Watch all form fields
  const formValues = watch();

  // Check if all required fields have values
  const isFormValid =
    formValues.philHealthId &&
    formValues.memberType &&
    formValues.registrationType &&
    formValues.firstPackage;
  return (
    <div
      className={`kpp-form-card ${breakpoint} mn-card secondary mn-bd-color`}
    >
      <div className="form-header-cntr">
        <IonLabel className="su-title">Be a Konsulta Member</IonLabel>
        <IonLabel className="su-description">
          Enter your PhilHealth credentials to sign up for Konsulta.
        </IonLabel>
      </div>
      <KPPBanner />
      <div className="su-note-box">
        <IonLabel className="su-note">
          <b>Note:</b> Closing or refreshing the browser will clear all the
          information you have entered.
        </IonLabel>
      </div>
      <FormProvider {...useFormMethods}>
        <div className="fields-container">
          <IonLabel className="field-title">
            Beneficiary Identification
          </IonLabel>
          <div className="field-row">
            <MNFormInput
              {...philHealthField}
              mask={{
                mask: [
                  ...Array(2).fill(/\d/),
                  "-",
                  ...Array(9).fill(/\d/),
                  "-",
                  ...Array(1).fill(/\d/),
                ],
              }}
            />
          </div>
          <div className="field-row">
            <MNFormRadioBox {...membershipField} />
          </div>
          <div className="field-row">
            <MNFormRadioBox {...registrationField} />
          </div>
        </div>
        <div className="fields-container group">
          <div className="field-row">
            <IonLabel className="field-title">
              Select Konsulta Package Provider
            </IonLabel>
          </div>
          {watchRegistrationType === "Transfer of KPP" && (
            <div className="field-row">
              <MNFormSearchAutoComplete {...previousPackageField} />
            </div>
          )}
          <div className="field-row">
            <MNFormSearchAutoComplete {...firstPackageField} />
          </div>
          <div className="field-row">
            <MNFormSearchAutoComplete {...secondPackageField} />
          </div>
        </div>
        {watchMemberType === KPP_MEMBER_TYPE_CONFIG.MEMBER.id && (
          <DependentInformation />
        )}
        <div className={`kpp-action-btns`}>
          <MNButton
            fill={isEmpty(authUser) ? "outline" : undefined}
            color={isEmpty(authUser) ? "primary" : ""}
            onClick={() => {
              // show dialog if the form has been touched
              console.info(formState);
              showDialog({ dialogComponent: <WarningDialog /> });
              // if (formState.isDirty) {
              //   showDialog({ dialogComponent: <WarningDialog /> });
              // } else {
              //   setRenderPage(RENDER_PAGE.signUp);
              // }
            }}
            disabled={!isEmpty(authUser)}
          >
            Previous
          </MNButton>
          <MNButton onClick={handleSubmit(onSubmit)} disabled={!isFormValid}>
            Next
          </MNButton>
        </div>
      </FormProvider>
    </div>
  );
};

export default KPPForm;

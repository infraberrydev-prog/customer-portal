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
import { useEffect, useMemo } from "react";
import { useSignUpStore } from "../useSignUpStore";
import { RENDER_PAGE } from "../config";
import { RENDER_KPP_PAGE } from "pages/Landing/MemberKppSignUp/config";
import KPPBanner from "./KPPBanner/KPPBanner";
import DependentInformation from "./DependentInformation";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningDialog from "../WarningDialog/WarningDialog";
import MNFormSearchAutoComplete, {
  iSearchSelectOptions,
  MNFormSearchAutoCompleteProps,
} from "../../../../components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useAuthStore } from "stores/global/auth";
import { compact, filter, isEmpty } from "lodash";
import {
  KPP_MEMBER_TYPE_CONFIG,
  KPP_REGISTRATION_TYPE_CONFIG,
} from "../../../../types/Global/constants";
import useHospitalPackageProvider from "../../../../providers/useHospitalPackageProvider";
import { useHospitalPackageStore } from "../../../../stores/global/provider";
import { Provider } from "../../../../types/Global/provider";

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
  secondPackage?: iSearchSelectOptions;
  dependents?: iDependent[];
}

const KPPForm = () => {
  useHospitalPackageProvider();
  const [hospitalProviders, setSearchProvider, loadingProviders] =
    useHospitalPackageStore(
      (state) => [
        state.hospitalProviders,
        state.setSearchProvider,
        state.loadingProviders,
      ],
      shallow
    );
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
  const {
    handleSubmit,
    watch,
    setValue,
    formState: { isValid },
  } = useFormMethods;
  const philHealthField: MNFormInputProps = {
    label: "PhilHealth Identification Number",
    name: "philHealthId",
    type: "text",
    placeholder: "00-000000000-0",
    rules: {
      required: "This field is required.",
      pattern: {
        value: /^\d{2}-\d{9}-\d$/,
        message: "Invalid PhilHealth Identification Number",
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
      required: "This field is required.",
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
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };
  const previousPackageField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Previous Konsulta Package Provider (KPP)",
      name: "previousPackage",
      placeholder: "Search Search Provider Name or Location or Location",
      hideArrows: true,
      queryLoading: loadingProviders,
      selectOptions: (hospitalProviders || []).map((item) => {
        return {
          value: item.provider_code,
          key: item.provider_code,
          label: item.provider_name,
        };
      }),
      onSearch: async (query: string) => {
        setSearchProvider(query);
        // todo: recheck implementation - for enhancements
        return new Promise((resolve) => {
          const results = (hospitalProviders || [])
            .map((item) => {
              return {
                value: item.provider_code,
                key: item.provider_code,
                label: item.provider_name,
              };
            })
            .filter((item) =>
              item.label.toLowerCase().includes(query.toLowerCase())
            );
          resolve(results);
        });
      },
    };
  }, [hospitalProviders, setSearchProvider, loadingProviders]);

  const watchSecondPackage = watch("secondPackage");

  console.log("watchSecondPackage ----- ", watchSecondPackage);
  const filteredFirstProviders = watchSecondPackage
    ? compact(
        filter(
          hospitalProviders,
          (item: Provider) => item.provider_code !== watchSecondPackage.value
        )
      )
    : hospitalProviders;

  const firstPackageField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "1st Choice of Konsulta Package Provider (KPP)",
      name: "firstPackage",
      placeholder: "Search Provider Name or Location",
      hideArrows: true,
      queryLoading: loadingProviders,
      selectOptions: (filteredFirstProviders || []).map((item) => {
        return {
          value: item.provider_code,
          key: item.provider_code,
          label: item.provider_name,
        };
      }),
      rules: {
        required: "This field is required.",
      },
      showRequiredMarker: true,
      onSearch: async (query: string) => {
        setSearchProvider(query);
        return new Promise((resolve) => {
          const results = (filteredFirstProviders || [])
            .map((item) => {
              return {
                value: item.provider_code,
                key: item.provider_code,
                label: item.provider_name,
              };
            })
            .filter((item) =>
              item.label.toLowerCase().includes(query.toLowerCase())
            );
          resolve(results);
        });
      },
    };
  }, [
    filteredFirstProviders,
    setSearchProvider,
    loadingProviders,
    watchSecondPackage,
  ]);

  const watchFirstPackage = watch("firstPackage");

  const filteredSecondProviders = watchFirstPackage
    ? filter(
        hospitalProviders,
        (item: Provider) => item.provider_code !== watchFirstPackage.value
      )
    : hospitalProviders;
  const secondPackageField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "2nd Choice of Konsulta Package Provider (KPP)",
      name: "secondPackage",
      placeholder: "Search Provider Name or Location",
      hideArrows: true,
      selectOptions: (filteredSecondProviders || []).map((item) => {
        return {
          value: item.provider_code,
          key: item.provider_code,
          label: item.provider_name,
        };
      }),
      queryLoading: loadingProviders,
      onSearch: async (query: string) => {
        setSearchProvider(query);
        // todo: recheck implementation - for enhancements
        return new Promise((resolve) => {
          const results = (filteredSecondProviders || [])
            .map((item) => {
              return {
                value: item.provider_code,
                key: item.provider_code,
                label: item.provider_name,
              };
            })
            .filter((item) =>
              item.label.toLowerCase().includes(query.toLowerCase())
            );
          resolve(results);
        });
      },
    };
  }, [
    filteredSecondProviders,
    setSearchProvider,
    loadingProviders,
    watchFirstPackage,
  ]);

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
    if (watchRegistrationType != KPP_REGISTRATION_TYPE_CONFIG.TRANSFER.id) {
      setValue("previousPackage", undefined);
    }
  }, [watchRegistrationType]);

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
          {watchRegistrationType ===
            KPP_REGISTRATION_TYPE_CONFIG.TRANSFER.id && (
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
              showDialog({
                dialogComponent: <WarningDialog />,
                hideCloseBtn: true,
              });
              // if (formState.isDirty) {
              //   showDialog({ dialogComponent: <WarningDialog /> });
              // } else {
              //   setRenderPage(RENDER_PAGE.signUp);
              // }
            }}
          >
            {authUser ? "Back to Konsulta Profile" : "Previous"}
          </MNButton>
          <MNButton onClick={handleSubmit(onSubmit)} disabled={!isValid}>
            Next
          </MNButton>
        </div>
      </FormProvider>
    </div>
  );
};

export default KPPForm;

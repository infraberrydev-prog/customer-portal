import "./ProfileSetupOverview.scss";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import {
  // formatContactNumber,
  formatToTitleCase,
  formatToTitleCaseExtensionName,
} from "utils/lib/common";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useProfileSetupStore } from "../useProfileSetupStore";
import { useSignUpProductActivation } from "utils/hooks/useProductActivation";
import ROUTES_URL from "routes/constants/routes";
import { RENDER_PAGE } from "../config";
import { useForm } from "react-hook-form";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MNVerifyConsent from "components/MNVerifyConsent/MNVerifyConsent";
import dayjs from "dayjs";
import { useFormsStore } from "stores/global/forms";
import { iFormSearchDropdownProps } from "types/Global/global";
import { DEFAULT_NO_VALUE } from "components/forms/MNFormInput/MNFormInput";

export interface iProfileSetupConsentForm {
  chkTerms: boolean;
}

const ProfileSetupOverview = () => {
  const { profileDetails, activationSources } = useProfileSetupStore();
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const { goTo } = useNavigateAnimation();
  const { setFormLoading } = useFormsStore();
  const { mutate: activateSignUpProduct } = useSignUpProductActivation(
    () => {
      setFormLoading(false);

      goTo(ROUTES_URL.create.completedSetup);
    },
    () => {
      setFormLoading(false);
    },
    () => {
      setFormLoading(true);
    }
  );
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iProfileSetupConsentForm>({
    mode: "all",
    reValidateMode: "onChange",
  });
  const { watch } = useFormMethods;
  const watchCheckTerms = watch("chkTerms");

  const handleConfirm = () => {
    activateSignUpProduct({
      signUpPayload: {
        activationCode: activationSources?.code ?? "",
        email: profileDetails.emailAddress,
        firstName: profileDetails.firstName,
        middleName:
          profileDetails.middleName === DEFAULT_NO_VALUE
            ? ""
            : profileDetails.middleName,
        lastName: profileDetails.lastName,
        extensionName: profileDetails.suffix ?? "",
        gender: (profileDetails.gender as iFormSearchDropdownProps)?.label[0],
        birthDate: dayjs(profileDetails.dateOfBirth).format("YYYY-MM-DD"),
        civilStatus: (profileDetails.civilStatus as iFormSearchDropdownProps)
          ?.label[0],
        currentAddress: {
          streetAddress: profileDetails.currentStreetAddress,
          barangay: (profileDetails.currentBarangay as iFormSearchDropdownProps)
            .label,
          cityMunicipality: (
            profileDetails.currentMunicipality as iFormSearchDropdownProps
          ).label,
          province: (profileDetails.currentProvince as iFormSearchDropdownProps)
            .label,
          zipCode: profileDetails.currentZipCode ?? "",
        },
        motherMaidenName: {
          firstName: profileDetails.motherMaidenFirstName,
          middleName: profileDetails.motherMaidenMiddleName === DEFAULT_NO_VALUE
            ? "" : profileDetails.motherMaidenMiddleName,
          lastName: profileDetails.motherMaidenLastName,
        },
        mobileNo: profileDetails.mobileNumber,
      },
      module: "customerregistration",
    });
  };

  if (currentSteps !== RENDER_PAGE.stepTwo) return;
  return (
    <div className={`profile-setup-overview ${breakpoint}`}>
      <div className="mn-flex column item-center">
        <div className="form-title-desc dark">
          <IonLabel className="form-title">Profile Setup Overview</IonLabel>
          <IonLabel className="form-desc">Confirm your information.</IonLabel>
        </div>
      </div>
      <MNAccordionWrapper
        title="Member Information"
        defaultOpen={true}
        classStyles="profile-setup-accordion"
      >
        <div className="mn-flex gap-8 column">
          <MNKeyValuePair
            className="row-item"
            keyText="Email Address"
            value={profileDetails.emailAddress}
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Mobile Number"
            value={profileDetails.mobileNumber}
          />
          <div className="mn-flex gap-8">
            <MNKeyValuePair
              className="row-item"
              keyText="First Name"
              value={formatToTitleCase(profileDetails.firstName)}
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Last Name"
              value={formatToTitleCase(profileDetails.lastName)}
            />
          </div>
          <div className="mn-flex gap-8">
            <MNKeyValuePair
              className="row-item "
              keyText="Middle Name"
              value={formatToTitleCase(profileDetails.middleName)}
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Extension / Suffix"
              value={formatToTitleCaseExtensionName(profileDetails.suffix)}
            />
          </div>
          <div className="mn-flex gap-8">
            <MNKeyValuePair
              className="row-item"
              keyText="Gender"
              value={(profileDetails.gender as iFormSearchDropdownProps).label}
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Date of Birth"
              value={profileDetails.dateOfBirth}
            />
          </div>
          <MNKeyValuePair
            className="row-item"
            keyText="Civil Status"
            value={
              (profileDetails.civilStatus as iFormSearchDropdownProps).label
            }
          />
        </div>
      </MNAccordionWrapper>

      <MNAccordionWrapper
        title="Current Address"
        defaultOpen={true}
        classStyles="profile-setup-accordion"
      >
        <div className="mn-flex gap-8 column">
          <MNKeyValuePair
            className={`row-item ${breakpoint}`}
            keyText="Street Address"
            value={profileDetails.currentStreetAddress}
          />
          <div className="mn-flex gap-8">
            <MNKeyValuePair
              className="row-item"
              keyText="Province"
              value={
                (profileDetails.currentProvince as iFormSearchDropdownProps)
                  .label
              }
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Municipality / City"
              value={
                (profileDetails.currentMunicipality as iFormSearchDropdownProps)
                  .label
              }
            />
          </div>
          <div className="mn-flex gap-8">
            <MNKeyValuePair
              className="row-item"
              keyText="Barangay"
              value={
                (profileDetails.currentBarangay as iFormSearchDropdownProps)
                  .label
              }
            />
            <MNKeyValuePair
              className="row-item"
              keyText="ZIP Code"
              value={profileDetails.currentZipCode}
            />
          </div>
        </div>
      </MNAccordionWrapper>

      <MNAccordionWrapper
        title="Mother's Maiden Name"
        defaultOpen={true}
        classStyles="profile-setup-accordion"
      >
        <div className="mn-flex gap-8 column">
          <MNKeyValuePair
            className={`row-item ${breakpoint}`}
            keyText="Mother's Maiden First Name"
            value={formatToTitleCase(profileDetails.motherMaidenFirstName)}
          />
          <MNKeyValuePair
            className={`row-item ${breakpoint}`}
            keyText="Mother's Maiden Middle Name"
            value={formatToTitleCase(profileDetails.motherMaidenMiddleName)}
          />
          <MNKeyValuePair
            className={`row-item ${breakpoint} middle-name`}
            keyText="Mother's Maiden Last Name"
            value={formatToTitleCase(profileDetails.motherMaidenLastName)}
          />
        </div>
      </MNAccordionWrapper>

      <MNVerifyConsent useFormMethods={useFormMethods} />

      <div className="mn-flex row gap-8 btns">
        <MNButton
          fill="outline"
          color="primary"
          onClick={() => {
            setCurrentSteps(RENDER_PAGE.stepOne);
          }}
          isFormComponent
        >
          Previous
        </MNButton>
        <MNButton
          onClick={handleConfirm}
          disabled={!watchCheckTerms}
          isFormComponent
        >
          Confirm
        </MNButton>
      </div>
    </div>
  );
};

export default ProfileSetupOverview;

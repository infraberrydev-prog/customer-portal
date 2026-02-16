import "./ProfileSetupOverview.scss";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { /*getApiErrorMsg,*/ useBreakpoint } from "utils/global";
// import { useMemo } from "react";
// import { shallow } from "zustand/shallow";
// import { AxiosError } from "axios";
// import { showToast } from "components/MNToastMessage/MNToastMessage";
// import { useFormsStore } from "stores/global/forms";
// import { submitConfirmedProfile } from "services/members";
// import { queryClient } from "routes/RouterQuery";
import {
  formatContactNumber,
  formatToTitleCase,
  formatToTitleCaseExtensionName,
} from "utils/lib/common";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useProfileSetupStore } from "../useProfileSetupStore";
import ROUTES_URL, { MAIN_WEB_URL } from "routes/constants/routes";
import { RENDER_PAGE } from "../config";
import { FormProvider, useForm } from "react-hook-form";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MNFormCheckbox, MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";

export interface iProfileSetupConsentForm {
  chkTerms: boolean;
}

const ProfileSetupOverview = () => {
  const { profileDetails } = useProfileSetupStore();
  // const { setFormLoading } = useFormsStore();
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iProfileSetupConsentForm>({
    mode: "all",
    reValidateMode: "onChange",
  });
  // const { handleSubmit, watch } = useFormMethods;

  const chkTermsField: MNFormCheckboxProps = {
    label: "",
    name: "chkTerms",
    className: "verify-consent-chkbox ion-no-padding ion-no-margin",
  };
  // const watchCheckTerms = watch("chkTerms");

  const handleConfirm = () => {
    goTo(ROUTES_URL.create.completedSetup);
    // try {
    //   if (memberProfileDetails) {
    //     setFormLoading(true);
    //     const response = await submitConfirmedProfile({
    //       memberExternalID: memberProfileDetails.memberProfile.profile.id ?? "",
    //       currentStepNumber: RENDER_PAGE.stepThree,
    //     });
    //     if (response && response.status.success) {
    //       setFormLoading(false);
    //       queryClient.invalidateQueries({
    //         queryKey: ["GET_MEMBER_PROFILE_DETAILS"],
    //       });
    //       setCompletedMemberProfileDetails(memberProfileDetails);
    //       goTo(ROUTES_URL.account.completedSetup);
    //     }
    //   }
    // } catch (error) {
    //   // console.log("handleSubmitFaceBio -- error -- ", error);
    //   const errorMsg = getApiErrorMsg(error as AxiosError);
    //   showToast("error", {
    //     message: errorMsg,
    //   });
    //   setFormLoading(false);
    // }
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
            value={formatContactNumber(profileDetails.mobileNumber)}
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
              className="row-item"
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
              value={profileDetails.gender as string}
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
            value={profileDetails.civilStatus as string}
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
              value={profileDetails.currentProvince as string}
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Municipality / City"
              value={profileDetails.currentMunicipality as string}
            />
          </div>
          <div className="mn-flex gap-8">
            <MNKeyValuePair
              className="row-item"
              keyText="Barangay"
              value={profileDetails.currentBarangay as string}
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

      <div className="verify-consent-ctnr">
        <div className="verify-consent-chk-ctnr">
          <FormProvider {...useFormMethods}>
            <div className="verify-chk-lbl-ctnr">
              <MNFormCheckbox {...chkTermsField} />
              <IonLabel className="verify-consent-text">
                By providing your personal information, you consent to its
                collection, use, processing, and storage in accordance with
                the provisions of the <b>Data Privacy Act of 2012</b> and the
                platform’s{" "}
                <a
                  className="text-terms-policy"
                  href={`${MAIN_WEB_URL}terms-and-conditions`}
                  target="_blank"
                >
                  <b>Terms & Condition</b>
                </a>{" "}
                and{" "}
                <a
                  className="text-terms-policy"
                  href={`${MAIN_WEB_URL}privacy-policy`}
                  target="_blank"
                >
                  <b>Data Privacy Policy</b>
                </a>
                .
              </IonLabel>
            </div>
          </FormProvider>
        </div>
      </div>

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
        <MNButton onClick={handleConfirm} isFormComponent>
          Confirm
        </MNButton>
      </div>
    </div>
  );
};

export default ProfileSetupOverview;

import { IonImg, IonLabel } from "@ionic/react";
import "./OverviewSummary.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMemberProfileSetupStore } from "../store";
import { useBreakpoint } from "utils/global";
// import { useMNStepperStore } from "../../../../components/MNStepper/useMNStepperStore";
// import { RENDER_PAGE } from "../config";
// import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
// import ROUTES_URL from "../../../../routes/constants/routes";
import { useMemo } from "react";
import { shallow } from "zustand/shallow";
// import { AxiosError } from "axios";
// import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
// import { useFormsStore } from "../../../../stores/global/forms";
// import { submitConfirmedProfile } from "../../../../services/members";
// import { queryClient } from "../../../../routes/RouterQuery";
import { formatContactNumber } from "utils/lib/common";
import { MNKeyValuePair } from "../../../../components/MNKeyValuePair/MNKeyValuePair";
// import { useCompletedSetupStore } from "../../CompletedSetup/store";

const OverviewSummary = () => {
  const { memberProfileDetails } = useMemberProfileSetupStore((store) => {
    return {
      memberProfileDetails: store.memberProfileDetails,
    };
  }, shallow);
  // const { setCompletedMemberProfileDetails } = useCompletedSetupStore(
  //   (store) => {
  //     return {
  //       setCompletedMemberProfileDetails:
  //         store.setCompletedMemberProfileDetails,
  //     };
  //   },
  //   shallow
  // );
  // const { setFormLoading } = useFormsStore();
  // const { currentSteps, setCurrentSteps } = useMNStepperStore();
  // const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();

  const faceBioPhoto = useMemo(() => {
    return (
      memberProfileDetails &&
      memberProfileDetails.memberProfile.biometrics.faceBiometricsUrl
    );
  }, [memberProfileDetails]);

  const eSigPhoto = useMemo(() => {
    return (
      memberProfileDetails &&
      memberProfileDetails.memberProfile.biometrics.eSignatureUrl
    );
  }, [memberProfileDetails]);

  const handleConfirm = async () => {
    // try {
    //   if (memberProfileDetails) {
    //     setFormLoading(true);
    //     const response = await submitConfirmedProfile({
    //       memberExternalID: memberProfileDetails.memberProfile.profile.id ?? "",
    //       currentStepNumber: RENDER_PAGE.stepFive,
    //     });
    //     if (response && response.status.success) {
    //       setFormLoading(false);
    //       queryClient.invalidateQueries({
    //         queryKey: ["GET_MEMBER_PROFILE_DETAILS"],
    //       });
    //       setCompletedMemberProfileDetails(memberProfileDetails);
    //       goTo(ROUTES_URL.memberProfileSetup.completedSetup);
    //     }
    //   }
    // } catch (error) {
    //   console.log("handleSubmitFaceBio -- error -- ", error);
    //   const errorMsg = getApiErrorMsg(error as AxiosError);
    //   showToast("error", {
    //     message: errorMsg,
    //   });
    //   setFormLoading(false);
    // }
  };
  console.log("STEP 5, overview -- ", memberProfileDetails);
  // if (
  //   currentSteps !== RENDER_PAGE.stepFive &&
  //   memberProfileDetails &&
  //   faceBioPhoto &&
  //   eSigPhoto
  // )
  //   return;
  return (
    <div className={`step-five-container ${breakpoint}`}>
      <div className="mn-flex column item-center">
        <IonLabel className="welcome-header-title">
          Member Profile Setup Overview
        </IonLabel>
        <IonLabel className="confirm-description">
          Confirm your information.
        </IonLabel>
        {faceBioPhoto && (
          <div className="face-bio-gradient">
            <IonImg src={faceBioPhoto} className="face-bio-photo" />
          </div>
        )}
      </div>
      <div className="content-details-container">
        <div>
          <IonLabel className="confirm-description">
            Member Information
          </IonLabel>
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="First Name"
            value={
              memberProfileDetails?.memberProfile.profile.personal.firstName
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Last Name"
            value={
              memberProfileDetails?.memberProfile.profile.personal.lastName
            }
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="Middle Name"
            value={
              memberProfileDetails?.memberProfile.profile.personal.middleName
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Extension / Suffix"
            value={memberProfileDetails?.memberProfile.profile.personal.suffix}
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="Gender"
            value={
              memberProfileDetails?.memberProfile.profile.personal.gender
                .description
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Date of Birth"
            value={
              memberProfileDetails?.memberProfile.profile.personal.dateOfBirth
            }
          />
        </div>
      </div>
      <div className="content-details-container">
        <div>
          <IonLabel className="confirm-description">
            Member Contact Details
          </IonLabel>
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="Personal Email Address"
            value={
              memberProfileDetails?.memberProfile.profile.personal.email ?? ""
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Personal Mobile Number"
            value={formatContactNumber(
              memberProfileDetails?.memberProfile.profile.personal
                .contactNumber ?? ""
            )}
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <div className="row-item">
            {eSigPhoto && (
              <IonImg src={eSigPhoto} className="e-signature-photo" />
            )}
            <IonLabel className="mn-key-text mn-ellipsis">
              E-signature of Member
            </IonLabel>
          </div>
        </div>
      </div>
      <div className="content-details-container">
        <div>
          <IonLabel className="confirm-description">
            Mother's Maiden Name
          </IonLabel>
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="First Name"
            value={
              memberProfileDetails?.memberProfile.profile.personal
                .motherFirstName ?? ""
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Last Name"
            value={
              memberProfileDetails?.memberProfile.profile.personal
                .motherLastName ?? ""
            }
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="Middle Name"
            value={
              memberProfileDetails?.memberProfile.profile.personal
                .motherMiddleName ?? ""
            }
          />
        </div>
      </div>
      <div className="confirm-btn">
        <MNButton onClick={handleConfirm} isFormComponent>
          Confirm
        </MNButton>
        <MNButton
          fill="outline"
          onClick={() => {
            // setCurrentSteps(RENDER_PAGE.stepFour);
          }}
          isFormComponent
        >
          Previous
        </MNButton>
      </div>
    </div>
  );
};

export default OverviewSummary;

import "./PersonalInfo.scss";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import StepOneConfirm from "./StepOneConfirm/StepOneConfirm";
// import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
// import ROUTES_URL from "../../../../routes/constants/routes";
import { RENDER_PAGE } from "../config";
import { useFormsStore } from "../../../../stores/global/forms";
// import { confirmMemberData } from "../../../../services/members";
// import { useMemberProfileSetupStore } from "../store";
// import { shallow } from "zustand/shallow";
// import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
// import { AxiosError } from "axios";
// import { queryClient } from "../../../../routes/RouterQuery";

const PersonalInfo = () => {
  const breakpoint = useBreakpoint();
  // const { goTo } = useNavigateAnimation();
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const { formLoading, setFormLoading } = useFormsStore();
  // const { memberProfileDetails } = useMemberProfileSetupStore((store) => {
  //   return { memberProfileDetails: store.memberProfileDetails };
  // }, shallow);

  const handleConfirmMyData = async () => {
    setFormLoading(true);
    setCurrentSteps(RENDER_PAGE.stepTwo);
    // try {
    //   if (memberProfileDetails) {
    //     const response = await confirmMemberData({
    //       memberExternalID: memberProfileDetails?.memberProfile.profile.id,
    //       currentStepNumber: RENDER_PAGE.stepOne, // starts at 0
    //     });
    //     if (response && response.status && response.status.success) {
    //       queryClient.invalidateQueries({
    //         queryKey: ["GET_MEMBER_PROFILE_DETAILS"],
    //       });
    //       setCurrentSteps(RENDER_PAGE.stepTwo);
    //       setFormLoading(false);
    //     }
    //   }
    // } catch (error) {
    //   console.log("Error Confirm Data -- ", error);
    //   const errorMsg = getApiErrorMsg(error as AxiosError);
    //   showToast("error", {
    //     message: errorMsg.toString(),
    //   });
    setFormLoading(false);
    // }
  };

  if (currentSteps !== RENDER_PAGE.stepOne) return;
  return (
    <div className={`step-1-card ${breakpoint}`}>
      <div className="confirm-container step-one">
        <div className="form-title-desc dark">
          <IonLabel className="form-title">Member Profile Setup</IonLabel>
          <IonLabel className="form-desc"> Is your data correct? </IonLabel>
        </div>
        <>
          <StepOneConfirm />
          <div className="mn-flex column gap-8">
            <MNButton onClick={handleConfirmMyData} isFormComponent>
              Yes, my data is correct
            </MNButton>
            <MNButton
              fill="outline"
              onClick={() => {
                // goTo(ROUTES_URL.memberProfileSetup.cancelSetup);
              }}
              disabled={formLoading}
            >
              No, some of the data is incorrect
            </MNButton>
          </div>
        </>
      </div>
    </div>
  );
};

export default PersonalInfo;

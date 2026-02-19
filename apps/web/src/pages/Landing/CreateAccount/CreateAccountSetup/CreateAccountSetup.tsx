import "./CreateAccountSetup.scss";
import { FormProvider, useForm } from "react-hook-form";
import { IonLabel } from "@ionic/react";
import { iFormSearchDropdownProps } from "types/Global/global";
import { iProfileSetupForm } from "./ProfileSetup/ProfileSetup";
import { 
  // getApiErrorMsg, 
  useBreakpoint 
} from "utils/global";
// import { queryClient } from "routes/RouterQuery";
// import { showToast } from "components/MNToastMessage/MNToastMessage";
// import { useFormsStore } from "stores/global/forms";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { useProfileSetupStore } from "../useProfileSetupStore";
import { RENDER_PAGE } from "../config";
// import { AxiosError } from "axios";
import { MNButton } from "components/MNButton/MNButton";
import ProfileSetup from "./ProfileSetup/ProfileSetup";
import dayjs from "dayjs";

const CreateAccountSetup = () => {
  const breakpoint = useBreakpoint();
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  // const { setFormLoading } = useFormsStore();
  const { setProfileDetails } = useProfileSetupStore();

  const useFormMethods = useForm<iProfileSetupForm>({
    mode: "all",
    reValidateMode: "onChange",
  });
  const { handleSubmit, formState } = useFormMethods;
  const { isValid } = formState;

  // const handleConfirmMyData = async (data: iProfileSetupForm) => {
  const handleConfirmMyData = (data: iProfileSetupForm) => {
    // setFormLoading(true);
    const transformedData = {
      ...data,
      gender: (data.gender as iFormSearchDropdownProps)?.label,
      dateOfBirth: dayjs(data.dateOfBirth).format("DD-MMM-YYYY"),
      civilStatus: (data.civilStatus as iFormSearchDropdownProps)?.label,
      currentProvince: (data.currentProvince as iFormSearchDropdownProps)?.label,
      currentMunicipality: (data.currentMunicipality as iFormSearchDropdownProps)?.label,
      currentBarangay: (data.currentBarangay as iFormSearchDropdownProps)?.label,
    };
    setProfileDetails(transformedData);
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
    //   // console.log("Error Confirm Data -- ", error);
    //   const errorMsg = getApiErrorMsg(error as AxiosError);
    //   showToast("error", {
    //     message: errorMsg.toString(),
    //   });
    //   setFormLoading(false);
    // }
  };

  if (currentSteps !== RENDER_PAGE.stepOne) return;
  return (
    <div className={`create-account-setup ${breakpoint}`}>
      <div className="confirm-container">
        <div className="form-title-desc dark">
          <IonLabel className="form-title"> Profile Setup </IonLabel>
          <IonLabel className="form-desc"> 
            Since this is your first time, we'll need a few details to set up your account.
          </IonLabel>
        </div>
        <FormProvider {...useFormMethods}>
          <ProfileSetup />
          <div className="mn-flex row gap-8">
            <MNButton 
              onClick={handleSubmit(handleConfirmMyData)} 
              disabled={!isValid}
              isFormComponent
            >
              Next
            </MNButton>
          </div>
        </FormProvider>
      </div>
    </div>
  );
};

export default CreateAccountSetup;

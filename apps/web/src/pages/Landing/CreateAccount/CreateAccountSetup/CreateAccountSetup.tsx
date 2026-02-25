import "./CreateAccountSetup.scss";
import { FormProvider, useForm } from "react-hook-form";
import { IonLabel } from "@ionic/react";
import { iFormSearchDropdownProps } from "types/Global/global";
import { iProfileSetupForm } from "./ProfileSetup/ProfileSetup";
import { useBreakpoint } from "utils/global";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { useProfileSetupStore } from "../useProfileSetupStore";
import { RENDER_PAGE } from "../config";
import { MNButton } from "components/MNButton/MNButton";
import ProfileSetup from "./ProfileSetup/ProfileSetup";
import dayjs from "dayjs";

const CreateAccountSetup = () => {
  const breakpoint = useBreakpoint();
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const { setProfileDetails } = useProfileSetupStore();

  const useFormMethods = useForm<iProfileSetupForm>({
    mode: "all",
    reValidateMode: "onChange",
  });
  const { handleSubmit, formState } = useFormMethods;
  const { isValid } = formState;

  const handleConfirmMyData = (data: iProfileSetupForm) => {
    const transformedData = {
      ...data,
      mobileNumber: "+63" + data.mobileNumber,
      gender: (data.gender as iFormSearchDropdownProps)?.label as string,
      dateOfBirth: dayjs(data.dateOfBirth).format("DD-MMM-YYYY"),
      civilStatus: (data.civilStatus as iFormSearchDropdownProps)?.label as string,
      currentProvince: (data.currentProvince as iFormSearchDropdownProps)?.label as string,
      currentMunicipality: (data.currentMunicipality as iFormSearchDropdownProps)?.label as string,
      currentBarangay: (data.currentBarangay as iFormSearchDropdownProps)?.label as string,
    };
    setProfileDetails(transformedData);
    setCurrentSteps(RENDER_PAGE.stepTwo);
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

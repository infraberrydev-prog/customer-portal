import "./MemberDetails.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { MNButton } from "components/MNButton/MNButton";
import { IonIcon } from "@ionic/react";
import { createOutline } from "ionicons/icons";

import PersonalInfoCard from "./ViewMemberDetails/PersonalInfoCard/PersonalInfoCard";
import EmploymentInfoCard from "./ViewMemberDetails/EmploymentInfoCard/EmploymentInfoCard";
import AddressInfoCard from "./ViewMemberDetails/AddressInfoCard/AddressInfoCard";
import LinkedIdCard from "./ViewMemberDetails/LinkedIdCard/LinkedIdCard";
import { useMemberManagementStore } from "../store";
import { useEffect } from "react";
import EditMemberDetails from "./EditMemberDetails/EditMemberDetails";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { iMemberInfoForm } from "./EditMemberDetails/MemberInfoForm/MemberInfoForm";
import { iEmployeeInfoForm } from "./EditMemberDetails/EmploymentInfoForm/EmploymentInfoForm";
import { iEmployeeAddressForm } from "./EditMemberDetails/AddressDetailsForm/AddressDetailsForm";
import { useSearchParams } from "react-router-dom";
import ROUTES_URL from "../../../../routes/constants/routes";
import { MEMBER_STATUS_CONFIG } from "../../../../types/Global/constants";

interface EditDetailsForm
  extends iMemberInfoForm,
    iEmployeeInfoForm,
    iEmployeeAddressForm {}

const memberInfoDetails = {
  firstName: "",
  lastName: "",
  middleName: "",
  extensionName: "",
  gender: "",
  placeOfBirthMunicipality: "",
  placeOfBirthProvince: "",
  personalEmailAddress: "",
  personalMobileNumber: "",
  dateOfBirth: "",
} as iMemberInfoForm;

const employeeInfoDetails = {
  employeeNumber: "",
  position: "",
  hireDate: "",
  workEmailAddress: "",
  workMobileNumber: "",
  tinNumber: "",
  grossMonthlySalary: "",
} as iEmployeeInfoForm;

const addressInfoDetails = {
  currentStreetAddress: "",
  currentProvince: "",
  currentMunicipality: "",
  currentBarangay: "",
  currentZipCode: "",
  permanentStreetAddress: "",
  permanentProvince: "",
  permanentMunicipality: "",
  permanentBarangay: "",
  permanentZipCode: "",
} as iEmployeeAddressForm;

const MemberDetails = () => {
  const breakpoint = useBreakpoint();
  const [searchParams, setSearchParams] = useSearchParams();
  const redirectMode = searchParams.get("redirectMode") === "edit";

  const { setMemberDetails, memberDetails, setIsEditMember, isEditMember } =
    useMemberManagementStore();
  useEffect(() => {
    setMemberDetails({ status: "active", memberType: "employee" });
  }, []);

  const useFormMethods = useForm<EditDetailsForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      ...memberInfoDetails,
      ...employeeInfoDetails,
      ...addressInfoDetails,
    },
  });

  const { handleSubmit } = useFormMethods;

  const onSubmit: SubmitHandler<EditDetailsForm> = (data) => {
    console.log("data -- ", data);
    setIsEditMember(false);
  };

  useEffect(() => {
    setIsEditMember(redirectMode);
  }, [redirectMode]);

  return (
    <MNPageNavAnimation>
      <div className={`member-view-page ${breakpoint}`}>
        <div className="member-view-header">
          <MNBackButton
            label="Back to Member Management"
            backUrl={ROUTES_URL.memberManagement.index}
          />
          {memberDetails?.status !== MEMBER_STATUS_CONFIG.A.name && (
            <div className="member-view-cta">
              {isEditMember ? (
                <MNButton
                  className="member-cancel-button"
                  onClick={() => {
                    setIsEditMember(false);
                    searchParams.delete("redirectMode");
                    setSearchParams(searchParams);
                  }}
                >
                  Cancel
                </MNButton>
              ) : (
                <MNButton
                  onClick={() => {
                    setIsEditMember(true);
                  }}
                >
                  <IonIcon
                    slot="start"
                    icon={createOutline}
                    aria-hidden="true"
                  />
                  Edit Member Profile
                </MNButton>
              )}
              <MNButton
                className="member-save-button"
                onClick={handleSubmit(onSubmit)}
                disabled={!isEditMember}
              >
                Save Changes
              </MNButton>
            </div>
          )}
        </div>
        {isEditMember ? (
          <div className="member-view-container">
            <FormProvider {...useFormMethods}>
              <EditMemberDetails />
            </FormProvider>
          </div>
        ) : (
          <div className="member-view-container">
            <PersonalInfoCard />
            {memberDetails?.memberType === "employee" && <EmploymentInfoCard />}
            <AddressInfoCard />
            {memberDetails?.status === "active" && <LinkedIdCard />}
          </div>
        )}
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberDetails;

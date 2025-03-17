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
import { MemberDetailsForm, useMemberManagementStore } from "../store";
import { useEffect } from "react";
import EditMemberDetails from "./EditMemberDetails/EditMemberDetails";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useParams, useSearchParams } from "react-router-dom";
import ROUTES_URL from "../../../../routes/constants/routes";
import { MEMBER_STATUS_CONFIG } from "../../../../types/Global/constants";
import { useMemberDetailsProvider } from "./provider";
import { shallow } from "zustand/shallow";

const MemberDetails = () => {
  const breakpoint = useBreakpoint();
  const [searchParams, setSearchParams] = useSearchParams();
  const redirectMode = searchParams.get("redirectMode") === "edit";
  const { id } = useParams();
  useMemberDetailsProvider({ memberExternalId: id ?? "" });

  const { memberDetails, setIsEditMember, isEditMember, resetMemberDetails } =
    useMemberManagementStore((store) => {
      return {
        memberDetails: store.memberDetails,
        setIsEditMember: store.setIsEditMember,
        isEditMember: store.isEditMember,
        resetMemberDetails: store.resetMemberDetails,
      };
    }, shallow);

  const useFormMethods = useForm<MemberDetailsForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { handleSubmit } = useFormMethods;

  const onSubmit: SubmitHandler<MemberDetailsForm> = (data) => {
    console.log("data -- ", data);
    setIsEditMember(false);
  };

  useEffect(() => {
    setIsEditMember(redirectMode);
  }, [redirectMode]);

  useEffect(() => {
    return () => {
      resetMemberDetails();
    };
  }, []);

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

import "./MemberDetails.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { MNButton } from "components/MNButton/MNButton";
import { IonIcon } from "@ionic/react";
import { createOutline } from "ionicons/icons";

import PersonalInfoCard from "./ViewMemberDetails/PersonalInfoCard/PersonalInfoCard";
import EmploymentInfoCard from "./ViewMemberDetails/EmploymentInfoCard/EmploymentInfoCard";
import AddressInfoCard from "./ViewMemberDetails/AddressInfoCard/AddressInfoCard";
import { MemberDetailsForm, useMemberManagementStore } from "../store";
import { useEffect, useMemo } from "react";
import EditMemberDetails from "./EditMemberDetails/EditMemberDetails";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useParams, useSearchParams } from "react-router-dom";
import ROUTES_URL from "../../../../routes/constants/routes";
import {
  MEMBER_ACCOUNT_TYPE_CONFIG,
  MEMBER_STATUS_CONFIG,
} from "../../../../types/Global/constants";
import { useMemberDetailsProvider } from "./provider";
import { shallow } from "zustand/shallow";
import { useFormsStore } from "../../../../stores/global/forms";
import { AxiosError } from "axios";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { updateMemberDetails } from "../../../../services/memberManagement";
import { queryClient } from "../../../../routes/RouterQuery";
import { FormDataInput, getModifiedFields } from "./util";
import IdWidget from "./ViewMemberDetails/IdWidget/IdWidget";

const MemberDetails = () => {
  const breakpoint = useBreakpoint();
  const [searchParams, setSearchParams] = useSearchParams();
  const redirectMode = searchParams.get("redirectMode") === "edit";
  const { id } = useParams();
  useMemberDetailsProvider({ memberExternalId: id ?? "" });
  const { setFormLoading } = useFormsStore();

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
  console.log("Member details: ", memberDetails);

  const { handleSubmit } = useFormMethods;

  const onSubmit: SubmitHandler<MemberDetailsForm> = async (data) => {
    console.log("data -- ", data, memberDetails);
    setFormLoading(true);
    try {
      // TODO: UPDATE THIS ONCE BE FIX THE EDIT MEMBER API
      if (memberDetails && data) {
        console.log("data ----- for EDIT ---- ", data);
        console.log("memberDetails ----- for EDIT ---- ", memberDetails);

        const mutatedFormData = getModifiedFields(
          memberDetails,
          data as FormDataInput
        );
        const payload = {
          ...mutatedFormData,
          memberInformation: {
            ...mutatedFormData.memberInformation,
            memberExternalId: memberDetails?.externalId ?? "",
          },
        };
        const updateResp = await updateMemberDetails({
          payload,
        });
        console.log("updateResp --- ", updateResp);
        if (updateResp && updateResp.status.success) {
          queryClient.invalidateQueries({
            queryKey: ["GET_MEMBER_DETAILS"],
          });
          showToast("success", {
            message: "Member Details Update Success!",
          });
          setFormLoading(false);
          setIsEditMember(false);
        }
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
      setFormLoading(false);
    }
  };

  useEffect(() => {
    setIsEditMember(redirectMode);
  }, [redirectMode]);

  useEffect(() => {
    return () => {
      resetMemberDetails();
    };
  }, []);

  const handleCancelEdit = () => {
    setIsEditMember(false);
    searchParams.delete("redirectMode");
    setSearchParams(searchParams);
  };
  const handleEditDetails = () => {
    setIsEditMember(true);
  };

  const renderMemberDetails = useMemo(() => {
    if (!memberDetails) return;
    console.log(memberDetails?.status);
    return (
      <FormProvider {...useFormMethods}>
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
                  onClick={handleCancelEdit}
                  isFormComponent
                >
                  Cancel
                </MNButton>
              ) : (
                <MNButton onClick={handleEditDetails}>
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
                isFormComponent
              >
                Save Changes
              </MNButton>
            </div>
          )}
        </div>
        {isEditMember ? (
          <div className="member-view-container">
            <EditMemberDetails />
          </div>
        ) : (
          <div className="member-view-container">
            <PersonalInfoCard />
            {memberDetails?.memberType.code ===
              MEMBER_ACCOUNT_TYPE_CONFIG.C.id && <EmploymentInfoCard />}
            <AddressInfoCard />
            {(memberDetails?.status === MEMBER_STATUS_CONFIG.A.name ||
              memberDetails?.status === MEMBER_STATUS_CONFIG.E.name) && (
              <IdWidget />
            )}
          </div>
        )}
      </FormProvider>
    );
  }, [memberDetails, isEditMember]);
  return (
    <MNPageNavAnimation>
      <div className={`member-view-page ${breakpoint}`}>
        {renderMemberDetails}
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberDetails;

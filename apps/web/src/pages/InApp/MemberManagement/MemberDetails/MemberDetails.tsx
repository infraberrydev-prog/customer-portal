import "./MemberDetails.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { MNButton } from "components/MNButton/MNButton";
import { IonIcon, IonSpinner } from "@ionic/react";
import { createOutline } from "ionicons/icons";

import PersonalInfoCard from "./ViewMemberDetails/PersonalInfoCard/PersonalInfoCard";
import EmploymentInfoCard from "./ViewMemberDetails/EmploymentInfoCard/EmploymentInfoCard";
import AddressInfoCard from "./ViewMemberDetails/AddressInfoCard/AddressInfoCard";
import { MemberDetailsForm, useMemberManagementStore } from "../store";
import { useEffect } from "react";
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

import { useNavigationBlocker } from "utils/hooks/useNavigationBlocker";
import { useMNDialogStore } from "components/MNDialog/store";
import DiscardChangesDialog from "pages/InApp/LinkedIds/EditAnId/DiscardChangesDialog/DiscardChangesDialog";
import { useAuthStore } from "stores/global/auth";
import { InfoBlueCircleIcon } from "assets/index";
import { IonLabel } from "@ionic/react";

const MemberDetails = () => {
  const breakpoint = useBreakpoint();
  const [searchParams, setSearchParams] = useSearchParams();
  const redirectMode = searchParams.get("redirectMode") === "edit";
  const { id } = useParams();
  useMemberDetailsProvider({ memberExternalId: id ?? "" });
  const { setFormLoading } = useFormsStore();
  const authUser = useAuthStore().authUser;

  const {
    memberDetails,
    setIsEditMember,
    isEditMember,
    resetMemberDetails,
    editMemberOnProgress,
    setEditMemberOnProgress,
  } = useMemberManagementStore((store) => {
    return {
      memberDetails: store.memberDetails,
      setIsEditMember: store.setIsEditMember,
      isEditMember: store.isEditMember,
      resetMemberDetails: store.resetMemberDetails,
      editMemberOnProgress: store.editMemberOnProgress,
      setEditMemberOnProgress: store.setEditMemberOnProgress,
    };
  }, shallow);
  const { isBlocked, reset, proceed } =
    useNavigationBlocker(editMemberOnProgress);
  const { showDialog, hideDialog } = useMNDialogStore();

  const useFormMethods = useForm<MemberDetailsForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const {
    handleSubmit,
    formState: { isDirty },
  } = useFormMethods;

  useEffect(() => {
    setEditMemberOnProgress(isDirty && isEditMember);
  }, [isDirty]);

  const showDiscardChangesModal = (fromCancel?: boolean) => {
    showDialog({
      dialogComponent: (
        <DiscardChangesDialog
          onConfirm={() => {
            if (fromCancel) {
              setIsEditMember(false);
              searchParams.delete("redirectMode");
              setSearchParams(searchParams);

              setEditMemberOnProgress(false);
              hideDialog();
              reset && reset();
            } else {
              hideDialog();
              // reset && reset();
              proceed && proceed();
            }
          }}
          onCancel={() => {
            hideDialog();
            reset && reset();
          }}
        />
      ),
      hideCloseBtn: true,
    });
  };

  useEffect(() => {
    if (isBlocked && isEditMember) showDiscardChangesModal();
  }, [isBlocked]);

  const onSubmit: SubmitHandler<MemberDetailsForm> = async (data) => {
    setFormLoading(true);
    try {
      // TODO: UPDATE THIS ONCE BE FIX THE EDIT MEMBER API
      if (memberDetails && data) {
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
          adminExternalId: authUser?.profile?.id,
        };
        const updateResp = await updateMemberDetails({
          payload,
        });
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

  const showSaveChangesModal = () => {
    showDialog({
      dialogComponent: (
        <div className={`member-edit-save-dialog ${breakpoint}`}>
          <div className="mn-flex column gap-8 item-center">
            <InfoBlueCircleIcon className="warning-icon" />
            <IonLabel className="mn-content-title warning">Save Changes</IonLabel>
          </div>
          <div>
            You can make updates while the member's account is <b>Inactive</b>.
            However, once the account becomes <b>Active</b>, kindly send us an
            email to <b>mediflex_constactus@medilink.ph</b> to make changes.

            Are you sure you want to proceed?
          </div>

          <div className="consent-action-btns">
            <MNButton fill="outline" color="primary" onClick={hideDialog}>
              Cancel
            </MNButton>
            <MNButton
              className="mn-member-edit-save-btn"
              color="primary"
              isFormComponent
              onClick={() => {
                hideDialog();
                handleSubmit(onSubmit)();
              }}
            >
              Yes, proceed
            </MNButton>
          </div>
        </div>
      ),
      hideCloseBtn: true,
    });
  }

  useEffect(() => {
    setIsEditMember(redirectMode);
  }, [redirectMode]);

  useEffect(() => {
    return () => {
      resetMemberDetails();
    };
  }, []);

  const handleCancelEdit = () => {
    if (isDirty) {
      setEditMemberOnProgress(isDirty);
      showDiscardChangesModal(isDirty);
    } else {
      setIsEditMember(false);
      searchParams.delete("redirectMode");
      setSearchParams(searchParams);
    }
  };
  const handleEditDetails = () => {
    if (isDirty) {
      setEditMemberOnProgress(isDirty);
      showDiscardChangesModal(isDirty);
    } else {
      setIsEditMember(false);
      searchParams.delete("redirectMode");
      setSearchParams(searchParams);
    }
  };

  const handleSaveEdit = () => {
    showSaveChangesModal();
  }

  if (!memberDetails)
    return (
      <div className="mn-default-holder-container">
        <IonSpinner color={"primary"} />
      </div>
    );
  return (
    <MNPageNavAnimation>
      <div className={`member-view-page ${breakpoint}`}>
        <FormProvider {...useFormMethods}>
          <div className="member-view-header">
            <MNBackButton
              label="Back to Member Management"
              backUrl={ROUTES_URL.memberManagement.index}
            />
            {memberDetails?.status === MEMBER_STATUS_CONFIG.I.name && (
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
                  onClick={handleSaveEdit}
                  disabled={!isEditMember || !isDirty}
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
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberDetails;

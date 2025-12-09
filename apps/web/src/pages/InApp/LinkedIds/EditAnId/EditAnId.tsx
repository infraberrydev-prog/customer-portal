import "./EditAnId.scss";
import { useEffect, useMemo } from "react";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { IonLabel } from "@ionic/react";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  CUSTOMER_PORTAL_S3_PREFIX,
  VALID_IDS_CONFIG,
  validIdsType,
} from "types/Global/constants";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { MNButton } from "components/MNButton/MNButton";
import MNFormFileInput, {
  MNFormFileInputProps,
} from "components/forms/MNFormFileInput/MNFormFileInput";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { awsUploadPhotoToS3, fileToBase64 } from "utils/lib/common";
import { useAuthStore } from "stores/global/auth";
import { memberEditLinkedId } from "services/memberManagement";
import { isEmpty } from "lodash";
import { useUpdateLinkedIds } from "utils/hooks/useFetchLinkedIds";
import { useFormsStore } from "stores/global/forms";
import { AxiosError } from "axios";
import {
  DEFAULT_ID_MAX,
  getMaxLengthValidationMsg,
  ID_PATTERN,
} from "utils/lib/validations";
import { useMemberEditIdStore } from "./store";
import { iFormSearchDropdownProps } from "types/Global/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { shallow } from "zustand/shallow";
import { useNavigationBlocker } from "utils/hooks/useNavigationBlocker";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBackButton from "components/MNBackButton/MNBackButton";
import DiscardChangesDialog from "./DiscardChangesDialog/DiscardChangesDialog";
import SaveChangesDialog from "./SaveChangesDialog/SaveChangesDialog";

interface iEditAnIdForm {
  selectId: iFormSearchDropdownProps;
  idNumber: string;
  idPhotoFront: File | string;
  idPhotoBack?: File | string;
}

const EditAnId = () => {
  const breakpoint = useBreakpoint();
  const {
    memberEditIdDetails,
    linkedIDChangeOnProgress,
    setLinkedIDChangeOnProgress,
  } = useMemberEditIdStore((store) => {
    return {
      memberEditIdDetails: store.memberEditIdDetails,
      linkedIDChangeOnProgress: store.linkedIDChangeOnProgress,
      setLinkedIDChangeOnProgress: store.setLinkedIDChangeOnProgress,
    };
  }, shallow);
  const { authUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { updateLinkedIds } = useUpdateLinkedIds();
  const { isBlocked, reset, proceed } = useNavigationBlocker(
    linkedIDChangeOnProgress
  );

  useEffect(() => {
    return () => {
      setLinkedIDChangeOnProgress(false);
    };
  }, []);

  const useFormMethods = useForm<iEditAnIdForm>({
    mode: "all",
    reValidateMode: "onChange",
    defaultValues: {
      selectId: {
        value:
          memberEditIdDetails?.idType &&
          VALID_IDS_CONFIG[memberEditIdDetails?.idType as validIdsType].id
            ? VALID_IDS_CONFIG[memberEditIdDetails?.idType as validIdsType].id
            : "",
        label:
          memberEditIdDetails?.idType &&
          VALID_IDS_CONFIG[memberEditIdDetails?.idType as validIdsType].name
            ? VALID_IDS_CONFIG[memberEditIdDetails?.idType as validIdsType].name
            : "",
        key:
          memberEditIdDetails?.idType &&
          VALID_IDS_CONFIG[memberEditIdDetails?.idType as validIdsType].id
            ? VALID_IDS_CONFIG[memberEditIdDetails?.idType as validIdsType].id
            : "",
      },
      idNumber: memberEditIdDetails?.idNo ?? "",
      idPhotoFront: memberEditIdDetails?.frontIdUrl
        ? memberEditIdDetails?.frontIdUrl
        : undefined,
      idPhotoBack: memberEditIdDetails?.backIdUrl
        ? memberEditIdDetails?.backIdUrl
        : undefined,
    },
  });

  const {
    handleSubmit,
    watch,
    formState: { isDirty },
  } = useFormMethods;

  const selectIdField: MNFormSelectInputProps = {
    label: "Select ID",
    name: "selectId",
    type: "text",
    placeholder: "Select ID",
    showRequiredMarker: true,
    // implement If the user has already linked an ID and tries to link again, the ID that has already been linked will be disabled.
    selectOptions: Object.entries(VALID_IDS_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Please select an ID",
    },
    disabled: true,
  };

  const idNumberField: MNFormInputProps = {
    label: "ID Number",
    name: "idNumber",
    type: "text",
    placeholder: "Enter ID Number",
    showRequiredMarker: true,
    maxlength: DEFAULT_ID_MAX,
    rules: {
      required: "Please enter ID Number",
      maxLength: {
        value: DEFAULT_ID_MAX,
        message: getMaxLengthValidationMsg(DEFAULT_ID_MAX),
      },
      ...ID_PATTERN("ID Number"),
    },
  };

  const idPhotoFrontField: MNFormFileInputProps = {
    name: "idPhotoFront",
    label: "ID Photo (Front)",
    maxSize: 5,
    acceptedFileTypes: [".jpg", ".jpeg", ".png"],
    showRequiredMarker: true,
    rules: {
      required: "ID Photo Front is required",
    },
    onFileSelected: (file) => {
      setLinkedIDChangeOnProgress(true); // set on progress once selected new image
      console.log("File selected:", file);
    },
    onFileError: (hasError) => {
      if (hasError) {
        console.log("File selection error occurred!");
      }
    },
  };

  const idPhotoBackField: MNFormFileInputProps = {
    name: "idPhotoBack",
    label: "ID Photo (Back)",
    maxSize: 5,
    acceptedFileTypes: [".jpg", ".jpeg", ".png"],
    showOptionalMarker: true,
    onFileSelected: (file) => {
      setLinkedIDChangeOnProgress(true); // set on progress once selected new image
      console.log("File selected:", file);
    },
    onFileError: (hasError) => {
      if (hasError) {
        console.log("File selection error occurred!");
      }
    },
  };
  const { setFormLoading } = useFormsStore();

  const watchSelectedID = watch("selectId");
  const watchIdNo = watch("idNumber");
  const watchFrontId = watch("idPhotoFront");

  const onSubmit: SubmitHandler<iEditAnIdForm> = async (data) => {
    showDialog({
      dialogComponent: (
        <SaveChangesDialog onConfirm={() => confirmSubmission(data)} />
      ),
      hideCloseBtn: true,
    });
  };

  const confirmSubmission: SubmitHandler<iEditAnIdForm> = async (data) => {
    setFormLoading(true);
    setLinkedIDChangeOnProgress(false);
    let frontIdS3Url: { fileUrl: string; fileName: string } | undefined;
    let backIdS3Url: { fileUrl: string; fileName: string } | undefined;
    try {
      if (data && data.idPhotoFront instanceof File) {
        const frontImgBase64 = await fileToBase64(data.idPhotoFront);
        frontIdS3Url = await awsUploadPhotoToS3({
          base64Image: frontImgBase64,
          fileName: `front_${data.selectId.value}_${
            authUser?.profile.id
          }_${new Date().toISOString()}`,
          prefix: `${CUSTOMER_PORTAL_S3_PREFIX.linkedIds}/${authUser?.profile.id}`,
        });
      }
      if (data && data.idPhotoBack instanceof File) {
        const backImgBase64 = data.idPhotoBack
          ? await fileToBase64(data.idPhotoBack)
          : "";
        backIdS3Url = !isEmpty(backImgBase64)
          ? await awsUploadPhotoToS3({
              base64Image: backImgBase64,
              fileName: `back_${data.selectId.value}_${
                authUser?.profile.id
              }_${new Date().toISOString()}`,
              prefix: `${CUSTOMER_PORTAL_S3_PREFIX.linkedIds}/${authUser?.profile.id}`,
            })
          : undefined;
      }
      if (authUser && authUser.profile.id) {
        const payload = {
          memberExternalID: authUser?.profile.id ?? "",
          idType: data?.selectId.value,
          idNumber: data?.idNumber || "",
          frontIdUrl: frontIdS3Url?.fileUrl
            ? frontIdS3Url.fileUrl
            : memberEditIdDetails?.frontIdUrl || "",
          backIdUrl: !isEmpty(backIdS3Url)
            ? (
                backIdS3Url as {
                  fileUrl: string;
                  fileName: string;
                }
              )?.fileUrl
            : (isEmpty(data.idPhotoBack) ? "" : (data.idPhotoBack as string)) ||
              "",
        };
        const responseEditId = await memberEditLinkedId(payload);
        if (responseEditId && responseEditId.status.success) {
          // handleRefetchUserData();
          // queryClient.invalidateQueries({
          //   queryKey: ["GET_MEMBER_LINK_ID_LIST"],
          // });
          // const updatedIdCardsData = await refetchMemberLinkedIdList();
          // const updatedIdCards: StackCards = {
          //   ...idCards,
          //   otherCards: otherCardsData(updatedIdCardsData?.data?.data as iLinkedIdListResponse[]) || [],
          // };
          // setIdCards(updatedIdCards);
          await updateLinkedIds();
          showToast("success", {
            message: "Successfully updated a Linked ID!",
          });
          setFormLoading(false);
          goTo(-1);
        }
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError.statusCode === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      } else {
        showToast("error", {
          message: errorResp,
        });
      }
      setFormLoading(false);
    } finally {
      hideDialog();
    }
  };

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty =
      isEmpty(watchSelectedID) ||
      isEmpty(watchIdNo) ||
      (isEmpty(watchFrontId) && !(watchFrontId as File)?.name) ||
      watchFrontId === undefined ||
      watchFrontId === null;
    return fieldsEmpty;
  }, [watchSelectedID, watchIdNo, watchFrontId]);

  useEffect(() => {
    setLinkedIDChangeOnProgress(isDirty);
  }, [isDirty]);

  useEffect(() => {
    if (isBlocked) {
      showDialog({
        dialogComponent: (
          <DiscardChangesDialog
            onConfirm={() => {
              hideDialog();
              // reset && reset();
              proceed && proceed();
            }}
            onCancel={() => {
              hideDialog();
              reset && reset();
            }}
          />
        ),
        hideCloseBtn: true,
      });
    }
  }, [isBlocked]);

  return (
    <MNPageNavAnimation>
      <div className={`link-id-details-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="link-id-details-header">
          <IonLabel>Edit ID Details</IonLabel>
        </div>
        <FormProvider {...useFormMethods}>
          <div className="link-id-details-container">
            <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
              <div className="mn-flex">
                <MNFormSelectInput
                  className="mi-select-id-input"
                  {...selectIdField}
                />
              </div>
              <div className="mn-flex">
                <MNFormInput
                  className="mi-id-number-input"
                  {...idNumberField}
                />
              </div>
              <div>
                <MNFormFileInput
                  {...idPhotoFrontField}
                  previousImageUrl={memberEditIdDetails?.frontIdUrl}
                  onFileRemoved={() => {
                    console.info("FILE HAS BEEN REMOVED");
                    setLinkedIDChangeOnProgress(true);
                  }}
                />
              </div>
              <div>
                <MNFormFileInput
                  {...idPhotoBackField}
                  previousImageUrl={memberEditIdDetails?.backIdUrl}
                  onFileRemoved={() => setLinkedIDChangeOnProgress(true)}
                />
              </div>
              <MNButton
                className={`confirm-btn ${breakpoint}`}
                color="primary"
                isFormComponent
                disabled={hasEmptyFields}
                onClick={handleSubmit(onSubmit)}
              >
                Save Changes
              </MNButton>
            </div>
          </div>
        </FormProvider>
      </div>
    </MNPageNavAnimation>
  );
};

export default EditAnId;

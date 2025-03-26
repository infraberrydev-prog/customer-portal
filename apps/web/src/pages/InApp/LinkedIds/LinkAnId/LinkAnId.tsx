import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./LinkAnId.scss";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { IonIcon, IonLabel } from "@ionic/react";
import { informationCircleOutline } from "ionicons/icons";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  CUSTOMER_PORTAL_S3_PREFIX,
  VALID_IDS_CONFIG,
} from "types/Global/constants";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useMNDialogStore } from "components/MNDialog/store";
import ListOfValidIdsDialog from "../ListOfValidIdsDialog/ListOfValidIdsDialog";
import { MNButton } from "components/MNButton/MNButton";
import MemberLinkIdSuccessDialog from "../IdSuccessDialog/MemberLinkIdSuccessDialog";
import MNFormFileInput, {
  MNFormFileInputProps,
} from "components/forms/MNFormFileInput/MNFormFileInput";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { awsUploadPhotoToS3, fileToBase64 } from "../../../../utils/lib/common";
import { useAuthStore } from "../../../../stores/global/auth";
import {
  memberEditLinkedId,
  memberLinkNewId,
} from "../../../../services/memberManagement";
import { isEmpty } from "lodash";
import { useInitAuthUser } from "../../../../utils/hooks/useInitAuthUser";
import { useFormsStore } from "../../../../stores/global/forms";
import { AxiosError } from "axios";
import {
  DEFAULT_ID_MAX,
  getMaxLengthValidationMsg,
  ID_PATTERN,
} from "../../../../utils/lib/validations";
import { useMemo } from "react";

interface iLinkAnIdForm {
  selectId: {
    id: string;
    value: string;
  };
  idNumber: string;
  idPhotoFront: File;
  idPhotoBack?: File;
}

interface LinkAnIdProps {
  isEdit?: boolean;
  initialValues?: iLinkAnIdForm;
}

const LinkAnId = ({ isEdit, initialValues }: LinkAnIdProps) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { handleRefetchUserData } = useInitAuthUser();
  const { authUser } = useAuthStore();

  const useFormMethods = useForm<iLinkAnIdForm>({
    mode: "all",
    reValidateMode: "onChange",
    defaultValues: initialValues || {
      selectId: { id: "", value: "" },
      idNumber: "",
      idPhotoFront: undefined,
      idPhotoBack: undefined,
    },
  });

  const { handleSubmit, watch } = useFormMethods;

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
      console.log("File selected:", file);
    },
    onFileError: (hasError) => {
      if (hasError) {
        console.log("File selection error occurred!");
      }
    },
  };
  const { setFormLoading } = useFormsStore();

  const onSubmit: SubmitHandler<iLinkAnIdForm> = async (data) => {
    setFormLoading(true);
    try {
      console.log("API call here", data);
      const frontImgBase64 = await fileToBase64(data.idPhotoFront);
      const backImgBase64 = data.idPhotoBack
        ? await fileToBase64(data.idPhotoBack)
        : "";
      if (frontImgBase64 && authUser && authUser.profile.id) {
        const frontIdS3Url = await awsUploadPhotoToS3({
          base64Image: frontImgBase64,
          fileName: `front_${data.selectId.value}_${
            authUser?.profile.id
          }_${new Date().toISOString()}`,
          prefix: `${CUSTOMER_PORTAL_S3_PREFIX.linkedIds}/${authUser?.profile.id}`,
        });
        const backIdS3Url = !isEmpty(backImgBase64)
          ? await awsUploadPhotoToS3({
              base64Image: backImgBase64,
              fileName: `back_${data.selectId.value}_${
                authUser?.profile.id
              }_${new Date().toISOString()}`,
              prefix: `${CUSTOMER_PORTAL_S3_PREFIX.linkedIds}/${authUser?.profile.id}`,
            })
          : "";

        if (isEdit) {
          const responseEditId = await memberEditLinkedId({
            memberExternalID: authUser?.profile.id ?? "",
            idType: data.selectId.value,
            idNumber: data.idNumber,
            frontIdUrl: frontIdS3Url?.fileUrl ?? "",
            backIdUrl: !isEmpty(backIdS3Url)
              ? (
                  backIdS3Url as {
                    fileUrl: string;
                    fileName: string;
                  }
                )?.fileUrl
              : "",
          });
          if (responseEditId && responseEditId.status.success) {
            handleRefetchUserData();
            showDialog({
              dialogComponent: (
                <MemberLinkIdSuccessDialog
                  idType={responseEditId.data.idType ?? data.selectId.value}
                  idNumber={responseEditId.data.idNumber ?? data.idNumber}
                />
              ),
              hideCloseBtn: true,
            });
            setFormLoading(false);
          }
        }
        const respAddNewId = await memberLinkNewId({
          memberExternalID: authUser?.profile.id ?? "",
          idType: data.selectId.value,
          idNumber: data.idNumber,
          frontIdUrl: frontIdS3Url?.fileUrl ?? "",
          backIdUrl: !isEmpty(backIdS3Url)
            ? (
                backIdS3Url as {
                  fileUrl: string;
                  fileName: string;
                }
              )?.fileUrl
            : "",
        });
        if (respAddNewId && respAddNewId.status.success) {
          handleRefetchUserData();
          showDialog({
            dialogComponent: (
              <MemberLinkIdSuccessDialog
                idType={respAddNewId.data.idType ?? data.selectId.value}
                idNumber={respAddNewId.data.idNumber ?? data.idNumber}
              />
            ),
            hideCloseBtn: true,
          });
          setFormLoading(false);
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

  const watchSelectedID = watch("selectId");
  const watchIdNo = watch("idNumber");
  const watchFrontId = watch("idPhotoFront");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty =
      isEmpty(watchSelectedID) ||
      isEmpty(watchIdNo) ||
      watchFrontId === undefined ||
      watchFrontId === null;
    return fieldsEmpty;
  }, [watchSelectedID, watchIdNo, watchFrontId]);

  return (
    <MNPageNavAnimation>
      <div className={`link-id-details-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="link-id-details-header">
          <IonLabel>{isEdit ? "Edit" : "Link"} an ID</IonLabel>
          <IonIcon
            className="info-icon"
            color="dark"
            onClick={() => {
              showDialog({
                dialogComponent: <ListOfValidIdsDialog />,
              });
            }}
            src={informationCircleOutline}
          />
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
                <MNFormFileInput {...idPhotoFrontField} />
              </div>
              <div>
                <MNFormFileInput {...idPhotoBackField} />
              </div>
              <MNButton
                className={`confirm-btn ${breakpoint}`}
                color="primary"
                isFormComponent
                disabled={hasEmptyFields}
                onClick={handleSubmit(onSubmit)}
              >
                Confirm
              </MNButton>
            </div>
          </div>
        </FormProvider>
      </div>
    </MNPageNavAnimation>
  );
};

export default LinkAnId;

import "./LinkAnId.scss";
import { useMemo } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { IonIcon, IonLabel } from "@ionic/react";
import { informationCircleOutline } from "ionicons/icons";
import { isEmpty } from "lodash";
import { awsUploadPhotoToS3, fileToBase64 } from "utils/lib/common";
import { memberLinkNewId } from "services/memberManagement";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useAuthStore } from "stores/global/auth";
import { useFormsStore } from "stores/global/forms";
import { useUpdateLinkedIds } from "utils/hooks/useFetchLinkedIds";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
// import { useRouteAnimationStore } from "stores/navigation/animation";
import { AxiosError } from "axios";
import { MNButton } from "components/MNButton/MNButton";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  CUSTOMER_PORTAL_S3_PREFIX,
  VALID_IDS_CONFIG,
  validIdsType,
} from "types/Global/constants";
import {
  DEFAULT_ID_MAX,
  getMaxLengthValidationMsg,
  ID_PATTERN,
} from "utils/lib/validations";
import MNFormFileInput, {
  MNFormFileInputProps,
} from "components/forms/MNFormFileInput/MNFormFileInput";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import ListOfValidIdsDialog from "../ListOfValidIdsDialog/ListOfValidIdsDialog";
import MemberLinkIdSuccessDialog from "../IdSuccessDialog/MemberLinkIdSuccessDialog";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBackButton from "components/MNBackButton/MNBackButton";

interface iLinkAnIdForm {
  selectId: {
    id: string;
    value: string;
  };
  idNumber: string;
  idPhotoFront: File;
  idPhotoBack?: File;
}

const LinkAnId = () => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();
  const { idCards } = useMemberCardStore();
  const { updateLinkedIds } = useUpdateLinkedIds();

  const useFormMethods = useForm<iLinkAnIdForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, watch } = useFormMethods;

  const selectIdField: MNFormSelectInputProps = {
    label: "Select ID",
    name: "selectId",
    type: "text",
    placeholder: "Select ID",
    showRequiredMarker: true,
    // implement If the user has already linked an ID and tries to link again, the ID that has already been linked will be disabled.
    selectOptions: Object.entries(VALID_IDS_CONFIG)
      .filter(
        ([key]) =>
          !idCards.otherCards
            ?.map((id) => id.idType?.toLowerCase()) // filter out card if already linked
            .includes(key.toLowerCase())
      )
      .map(([key, value]) => {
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
  // const { prevUrl } = useRouteAnimationStore();
  // console.log("prevUrl -- ", prevUrl);
  const onSubmit: SubmitHandler<iLinkAnIdForm> = async (data) => {
    setFormLoading(true);
    try {
      // console.log("API call here", data);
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
          await updateLinkedIds();

          showDialog({
            dialogComponent: (
              <MemberLinkIdSuccessDialog
                idType={
                  respAddNewId.data.idType
                    ? VALID_IDS_CONFIG[respAddNewId.data.idType as validIdsType]
                        .name
                    : VALID_IDS_CONFIG[data.selectId.value as validIdsType].name
                }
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
    }   // todo: imitate OtherIds.tsx to make use of finally in setFormLoading(false);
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
          <IonLabel>Link an ID</IonLabel>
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

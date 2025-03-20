import "./MemberManagementForm.scss";
import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useMemberManagementStore } from "../store";

import MemberFileUpload from "./MemberFileUpload/MemberFileUpload";
import { useEffect, useState } from "react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import OnprogressDialog from "./OnprogressDialog/OnprogressDialog";
import { useMNDialogStore } from "components/MNDialog/store";
import { useNavigationBlocker } from "utils/hooks/useNavigationBlocker";
import { MEMBER_UPLOAD_TEMPLATE } from "../config";
import { awsUploadFileToS3 } from "utils/lib/common";
import {
  memberBatchUpload,
  memberBatchUploadResult,
} from "services/memberManagement";
import { useAuthStore } from "stores/global/auth";
import { AxiosError } from "axios";
import { getApiErrorMsg } from "utils/global";
import { queryClient } from "../../../../routes/RouterQuery";
import { CUSTOMER_PORTAL_S3_PREFIX } from "../../../../types/Global/constants";
import { find, isEmpty } from "lodash";
import { UserRole } from "../../../../types/User/users";
import { USER_ROLES_CONFIG } from "../../../../types/Global/roles";

const MemberManagementForm = () => {
  const breakpoint = useBreakpoint();
  const [selectedFile, setSelectedFile] = useState<File | null>();
  const [batchId, setBatchId] = useState<string>("");
  const {
    fileSelected,
    fileError,
    setIsSubmitted,
    isSubmitted,
    setUploadingOnprogress,
    uploadCompleted,
    uploadingOnprogress,
    setProgressValue,
    progressValue,
    setMemberResult,
  } = useMemberManagementStore();
  const { authUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { isBlocked, reset } = useNavigationBlocker(uploadingOnprogress);

  const userType =
    authUser &&
    !isEmpty(
      find(
        authUser?.roles,
        (role: UserRole) => role.id === USER_ROLES_CONFIG[1].id
      )
    )
      ? "company"
      : "lgu";
  const templateUrl = MEMBER_UPLOAD_TEMPLATE[userType];

  const handleFileSelected = (file: File | null) => {
    console.log("Selected file:", file);

    setSelectedFile(file);

    // Read the file as an ArrayBuffer (for further processing)
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = e.target?.result;
        console.log("File data (ArrayBuffer):", data);
        // setSelectedFile(data);
        // If you need to parse the XLSX content, you can use a library such as SheetJS:
        // const workbook = XLSX.read(data, { type: 'array' });
        // console.log(workbook);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  useEffect(() => {
    handleFileSelected(fileSelected);
  }, [fileSelected]);

  useEffect(() => {
    if (isBlocked) {
      showDialog({
        dialogComponent: (
          <OnprogressDialog
            onConfirm={() => {
              hideDialog();
              reset && reset();
            }}
          />
        ),
        hideCloseBtn: true,
      });
    }
  }, [isBlocked]);

  useEffect(() => {
    return () => {
      setBatchId("");
      setSelectedFile(null);
    };
  }, []);

  const [uploadError, setUploadError] = useState<string | null>(null);
  const handleUpload = async () => {
    if (uploadCompleted) {
      queryClient.invalidateQueries({
        queryKey: ["GET_MEMBER_MANAGEMENT_LIST"],
      });
      goTo(ROUTES_URL.memberManagement.index);
    } else if (selectedFile?.name && authUser?.profile?.id) {
      setIsSubmitted(true);
      setUploadingOnprogress(true);

      try {
        // upload file and get url and filename from S3
        const response = await awsUploadFileToS3({
          file: selectedFile,
          prefix: CUSTOMER_PORTAL_S3_PREFIX.batchUploadLogs,
        });

        // console.info(response);
        // progress bar make it work first
        setProgressValue(progressValue + 0.33);
        // pass the url, filename and accountid to able to save on db
        const uploadResult = await memberBatchUpload({
          accountId: authUser?.employmentInformation?.account.id, //authUser?.profile?.id,
          fileUrl: response?.fileUrl ?? "",
          filename: response?.filename ?? "",
        });

        // console.info(uploadResult);
        // progress bar make it work first
        setProgressValue(progressValue + 0.33);

        if (uploadResult?.data?.batchId) {
          setBatchId(uploadResult?.data?.batchId);

          // get result of batch upload
          const result = await memberBatchUploadResult({
            batch_id: uploadResult?.data?.batchId,
          });

          // console.info(result);

          setMemberResult(result?.metadata);
        }

        // progress bar make it work first
        // since there are 3 apis
        setProgressValue(1);
      } catch (error) {
        console.log("error -- ", error);
        const errorResp = getApiErrorMsg(error as unknown as AxiosError);
        setUploadError(errorResp);
        setUploadingOnprogress(false);
      }
    }
  };

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`add-member-page ${breakpoint}`}>
          <div className="add-member-breadcrum">
            <MNBackButton label="Back to Member Management" />
          </div>

          <div className="add-member-form">
            <IonLabel className="add-member-form-title">Add Members</IonLabel>
            <IonLabel className="add-member-description-page">
              Prepare a .xlsx file of your member master list.{" "}
              <a href={templateUrl}>Download Template</a>
            </IonLabel>
            <div className="add-member-instruction">
              <IonLabel class="add-member-instuction-title">
                File upload guidelines:
              </IonLabel>
              <div className="instruction-list">
                <ul>
                  <li>Each batch upload is limited to 1,000 rows</li>
                  <li>File should not exceed 25MB</li>
                  <li>
                    Ensure that there are no missing items for the required
                    fields
                  </li>
                  <li>File must be saved as .XLSX format</li>
                </ul>
              </div>
            </div>
            <IonLabel className="add-member-upload-title">
              Upload file here:
            </IonLabel>

            <MemberFileUpload
              batch_id={batchId}
              uploadError={uploadError}
              setUploadError={setUploadError}
            />
            <div className="add-member-actions">
              <MNButton
                className="add-member-save-btn"
                onClick={handleUpload}
                disabled={!selectedFile?.name || fileError || isSubmitted}
              >
                {uploadCompleted ? "Done" : "Upload"}
              </MNButton>
            </div>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberManagementForm;

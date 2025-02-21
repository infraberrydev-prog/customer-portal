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

export const UPLOAD_RESULT = {
  total: 10,
  errors: 2,
  success: 8,
};

const MemberManagementForm = () => {
  const breakpoint = useBreakpoint();
  const [selectedFile, setSelectedFile] = useState<File | null>();
  const [fileExeededError, setFileExeededError] = useState<boolean>(false);
  const {
    fileSelected,
    fileError,
    setIsSubmitted,
    isSubmitted,
    setUploadingOnprogress,
    uploadCompleted,
    uploadingOnprogress,
  } = useMemberManagementStore();
  const { goTo } = useNavigateAnimation();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { isBlocked, reset } = useNavigationBlocker(uploadingOnprogress);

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
    setFileExeededError(fileError);
  }, [fileError]);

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
              <a href="#">Download Template</a>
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
            <MemberFileUpload />
            <div className="add-member-actions">
              <MNButton
                className="add-member-save-btn"
                onClick={() => {
                  if (uploadCompleted) {
<<<<<<< HEAD
                    showToast("success", {
                      message: `Successfully added ${UPLOAD_RESULT.total} member/s!`,
                    });
                    resetUploadStore();
=======
>>>>>>> dd8539a (PHILG-1586 | Member Management | FIX the success message snack bar did not appear upon clicking the 'Back to Member Management' button after successful upload)
                    goTo(ROUTES_URL.memberManagement.index);
                  } else {
                    setIsSubmitted(true);
                    setUploadingOnprogress(true);
                  }
                }}
                disabled={
                  !selectedFile?.name || fileExeededError || isSubmitted
                }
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

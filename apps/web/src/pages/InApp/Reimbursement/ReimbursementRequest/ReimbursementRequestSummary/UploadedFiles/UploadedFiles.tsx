import "./UploadedFiles.scss";
import { documentOutline, eyeOutline } from "ionicons/icons";
import { IonIcon, IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useReimbursementRequestInfoStore } from "../../useReimbursmentRequestInfoStore";
import { formatFileSize } from "utils/lib/common";

const UploadedFiles = () => {
  const { uploadedDocuments } = useReimbursementRequestInfoStore();
  return (
    <>
    {uploadedDocuments?.documents.map((file, index) => {
      return (
        <div key={index} className="uploaded-files-container">
          <div className="mn-file-icon-ctnr">
            <IonIcon
              className="upload-file-icon"
              icon={documentOutline}
            />
          </div>
          <div className="uploaded-files-content">
            <div className="uploaded-files-content-details">
              <IonLabel className="mn-file-name-label">
                {file.name}
                <p>{formatFileSize(file.size)}</p>
              </IonLabel>
              <MNButton
                className="mn-view-btn ion-no-padding ion-no-margin"
                color="medium"
                fill="clear"
                onClick={() => {
                  window.open(file.url, "_blank");
                }}
              >
                <IonIcon
                  className="view-file-icon"
                  icon={eyeOutline}
                />
              </MNButton>
            </div>
          </div>
        </div>
        );
    })}
    </>
  );
}

export default UploadedFiles;
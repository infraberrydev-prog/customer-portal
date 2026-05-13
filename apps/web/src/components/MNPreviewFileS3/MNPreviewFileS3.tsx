import { IonIcon, IonLabel } from "@ionic/react";
import { documentOutline, eyeOutline } from "ionicons/icons";
import "./MNPreviewFileS3.scss";
import { useFileSize } from "utils/hooks/useFileSize";
import { formatFileSize } from "utils/lib/common";

interface AttachmentFile {
  fileName: string;
  filePath: string; // S3 link or relative path
}

interface MNFilePreviewProps {
  file: AttachmentFile | null | undefined;
  showPreviewButton?: boolean;
}

const MNPreviewFileS3: React.FC<MNFilePreviewProps> = ({
  file,
  showPreviewButton = true,
}) => {
  if (!file) return null;

  const { data: fileSize } = useFileSize(file.filePath);

  const handlePreview = () => {
    if (file.filePath) {
      window.open(file.filePath, "_blank");
    }
  };

  return (
    <div className="mn-file-preview">
      <div className="preview-container">
        <div className="mn-file-icon-ctnr">
          <IonIcon className="upload-file-icon" icon={documentOutline} />
        </div>
      </div>
      <div className="file-info mn-flex column">
        <IonLabel className="file-name">{file.fileName}</IonLabel>
        {fileSize !== undefined && (
          <IonLabel className="file-size">{formatFileSize(fileSize)}</IonLabel>
        )}
      </div>
      {showPreviewButton && (
        <button className="preview-button" onClick={handlePreview}>
          <IonIcon icon={eyeOutline} />
        </button>
      )}
    </div>
  );
};

export default MNPreviewFileS3;

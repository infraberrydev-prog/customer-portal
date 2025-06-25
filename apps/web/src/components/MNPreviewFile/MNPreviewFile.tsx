import { IonIcon, IonLabel } from "@ionic/react";
import { documentOutline, eyeOutline } from "ionicons/icons";
import "./MNPreviewFile.scss";

interface CustomFile {
  file: File;
  id: string;
  name: string;
  progress: number;
  size: number;
}

interface MNFilePreviewProps {
  file: CustomFile | File | null | undefined;
  showPreviewButton?: boolean;
}

const MNPreviewFile: React.FC<MNFilePreviewProps> = ({
  file,
  showPreviewButton = true,
}) => {
  if (!file) return null;

  const getFileObject = (file: CustomFile | File): File => {
    return "file" in file ? file.file : file;
  };

  const handlePreview = () => {
    try {
      const fileObj = getFileObject(file);
      const fileUrl = URL.createObjectURL(fileObj);
      window.open(fileUrl, "_blank");
      URL.revokeObjectURL(fileUrl);
    } catch (error) {
      console.error("Error previewing file:", error);
    }
  };

  const actualFile = getFileObject(file);

  return (
    <div className="mn-file-preview">
      <div className="preview-container">
        <div className="mn-file-icon-ctnr">
          <IonIcon className="upload-file-icon" icon={documentOutline} />
        </div>
      </div>
      <div className="file-info mn-flex column">
        <IonLabel className="file-name">{actualFile.name}</IonLabel>
        <IonLabel className="file-size">
          {actualFile.size >= 1024 * 1024
            ? `${(actualFile.size / (1024 * 1024)).toFixed(2)} MB`
            : `${(actualFile.size / 1024).toFixed(2)} KB`}
        </IonLabel>
      </div>
      {showPreviewButton && (
        <button className="preview-button" onClick={handlePreview}>
          <IonIcon icon={eyeOutline} />
        </button>
      )}
    </div>
  );
};

export default MNPreviewFile;

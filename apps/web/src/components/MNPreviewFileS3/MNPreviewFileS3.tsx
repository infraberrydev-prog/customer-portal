import { IonIcon, IonLabel, IonSpinner } from "@ionic/react";
import { documentOutline, eyeOutline } from "ionicons/icons";
import "./MNPreviewFileS3.scss";
import { useFileSize } from "utils/hooks/useFileSize";
import { formatFileSize } from "utils/lib/common";
import { useViewFile } from "utils/hooks/useFile";
import { useEffect } from "react";
import { isEmpty } from "lodash";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

interface AttachmentFile {
  fileName: string;
  filePath: string; // S3 link or relative path
  fileSize?: string; // Optional file size for display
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

  const filePathForFileSize = file.fileSize ? undefined : file.filePath;
  const { data: fileSize } = useFileSize(filePathForFileSize);

  const { data, isFetching, refetch, isError } = useViewFile({
    fileUrl: file.filePath,
  });

  useMNDisplayError({
    error: null,
    isError,
    showUnexpectedErrorMessage: true,
  });

  const handlePreview = () => {
    if (file.filePath) {
      refetch();
    }
  };

  useEffect(() => {
    if (!isEmpty(data) && data.url) {
      window.open(data.url, "_blank");
    }
  }, [data]);

  return (
    <div className="mn-file-preview">
      <div className="preview-container">
        <div className="mn-file-icon-ctnr">
          <IonIcon className="upload-file-icon" icon={documentOutline} />
        </div>
      </div>
      <div className="file-info mn-flex column">
        <IonLabel className="file-name">{file.fileName}</IonLabel>
        {(fileSize !== undefined || file.fileSize !== undefined) && (
          <IonLabel className="file-size">
            {fileSize !== undefined ? formatFileSize(fileSize) : file.fileSize}
          </IonLabel>
        )}
      </div>
      {showPreviewButton && (
        <button
          className="preview-button"
          onClick={handlePreview}
          disabled={isFetching}
        >
          {isFetching ? (
            <IonSpinner color="primary" />
          ) : (
            <IonIcon icon={eyeOutline} />
          )}
        </button>
      )}
    </div>
  );
};

export default MNPreviewFileS3;

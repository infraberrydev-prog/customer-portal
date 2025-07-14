import "./UploadedFiles.scss";
import { useReimbursementRequestInfoStore } from "../../useReimbursmentRequestInfoStore";
import MNPreviewFile from "components/MNPreviewFile/MNPreviewFile";

const UploadedFiles = () => {
  const { uploadedDocuments } = useReimbursementRequestInfoStore();

  const renderDocuments = () => {
    if (!uploadedDocuments?.documents?.length) return "No documents uploaded";

    return (
      <div className="mn-flex column gap-8">
        {uploadedDocuments.documents.map((file: File, index: number) => (
          <MNPreviewFile key={index} file={file} showPreviewButton={true} />
        ))}
      </div>
    );
  };
  return (renderDocuments());
}

export default UploadedFiles;
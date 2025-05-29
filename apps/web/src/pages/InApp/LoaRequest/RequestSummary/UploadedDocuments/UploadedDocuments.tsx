import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import MNPreviewFile from "components/MNPreviewFile/MNPreviewFile";

const UploadedDocuments = () => {
    const { uploadedDocuments } = useLoaRequestInfoStore();
    if (!uploadedDocuments?.documents.length) {
        return null;
      }
      return (
        <div className="mn-flex gap-16 column">
          <MNAccordionWrapper title="Uploaded Documents" defaultOpen={true}>
            <div className="mn-flex gap-16 column">
              {uploadedDocuments.documents.map((file, index) => (
                <MNPreviewFile
                  key={index} 
                  file={file}
                  showPreviewButton={true}
                />
              ))}
            </div>
          </MNAccordionWrapper>
        </div>
      );
    };

export default UploadedDocuments;

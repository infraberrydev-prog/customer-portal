import "./ReimbursementUpload.scss";
import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import {
  StepComponentProps,
  ReimbursementDocuments,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MNMultiFileUploader from "components/forms/MNMultiFileUploader/MNMultiFileUploader";
import { isPlanUnderWindowPeriod } from "utils/lib/planUtils";
import { renameEmergencyForWindowPeriod } from "../../hooks/useRenameEmergency";

const ReimbursementUpload = ({ updateSwiperHeight }: StepComponentProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const breakpoint = useBreakpoint();
  const {
    reimbursementRequestType,
    setUploadedDocuments,
    changeReimbursementType,
    setChangeReimbursementType,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
    reimbursementRequestor,
  } = useReimbursementRequestInfoStore();
  const isMobile = breakpoint !== "laptop";

  const methods = useForm<ReimbursementDocuments>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const {
    handleSubmit,
    formState: { isValid },
  } = methods;

  const onNext = handleSubmit((data) => {
    // console.log(data, "--uploaded");
    setUploadedDocuments({ documents: data.documents });
    setReimbursementCurrentStep(reimbursementCurrentStep + 1);
  });

  const isInWindowPeriod = isPlanUnderWindowPeriod(
    reimbursementRequestor?.plan,
    reimbursementRequestor?.policyStatus
  );

  return (
    <FormProvider {...methods}>
      <div
        className={`mm-reimbursement-upload mn-flex column gap-24 ${breakpoint}`}
      >
        <div className="mn-flex column gap-8">
          {reimbursementRequestType && (
            <IonLabel className="custom-form-name mn-font-lg bold">
              {renameEmergencyForWindowPeriod(
                isInWindowPeriod,
                reimbursementRequestType.title
              )}{" "}
              Requirements
            </IonLabel>
          )}
        </div>
        <div>
          <MNAccordionWrapper
            title="Required documents"
            defaultOpen={false}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="reimbursement-upload-description">
              {reimbursementRequestType?.documents?.requiredDocs.map((doc, index) => (
                <li key={index} className="reimbursement-section">
                  <p className="title"><strong>{doc.subtype}</strong></p>
                  <ol>
                    {doc.listOfDocs.map((docItem, i) => (
                      <li key={i}>{docItem}</li>
                    ))}
                  </ol>
                </li>
              ))}    
            </div>       
          </MNAccordionWrapper>
        </div>

        <MNMultiFileUploader
          key={reimbursementRequestType?.value}
          name="documents"
          label="Upload file:"
          isFormComponent
          updateSwiperHeight={updateSwiperHeight}
          onUploadStart={() => setIsUploading(true)}
          onUploadComplete={() => {
            setIsUploading(false);
            setChangeReimbursementType(false);
          }}
          useCustomLabel={true}
          rules={{
            required: "Please upload required documents",
          }}
          showRequiredMarker={true}
        />
        <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
          <MNButton
            size="medium"
            color="primary"
            className={!isMobile ? "desktop-continue-button" : ""}
            disabled={!isValid || isUploading || changeReimbursementType}
            onClick={onNext}
          >
            <IonLabel className="next-text">Next</IonLabel>
          </MNButton>
          <MNButton
            className={
              !isMobile ? "desktop-continue-button neutral" : "neutral"
            }
            fill="outline"
            size="medium"
            onClick={() => {
              setReimbursementCurrentStep(reimbursementCurrentStep - 1);
            }}
          >
            <IonLabel className="previous-text">Previous</IonLabel>
          </MNButton>
        </div>
      </div>
    </FormProvider>
  );
};

export default ReimbursementUpload;

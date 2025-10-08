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
import { renameEmergencyForWindowPeriod } from "../dummy";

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
            {reimbursementRequestType?.title === "Procedure" ? (  // TODO: BE adjustment for proper display
              <div className="reimbursement-upload-description"> 
                <div className="reimbursement-section">
                  <strong className="title">Outpatient Laboratory and Diagnostics</strong>
                  <ol className="list">
                    {reimbursementRequestType.documents?.slice(0, 4).map((doc, index) => (
                      <li key={`lab-${index}`}>{doc}</li>
                    ))}
                  </ol>
                </div>
                <div className="reimbursement-section">
                  <strong className="title">Outpatient / Minor Procedure / Operation</strong>
                  <ol className="list">
                    {reimbursementRequestType.documents?.slice(4).map((doc, index) => (
                      <li key={`proc-${index + 4}`}>{doc}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ) : (
              <div className="reimbursement-upload-description">
                <ol>
                  {reimbursementRequestType?.documents?.map((doc, index) => (
                    <li key={index}>{doc}</li>
                  ))}
                </ol>
              </div>
            )}            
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

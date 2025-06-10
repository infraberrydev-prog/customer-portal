import "./ReimbursementUpload.scss";
import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { StepComponentProps, ReimbursementDocuments, useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";

import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MNMultiFileUploader from "components/forms/MNMultiFileUploader/MNMultiFileUploader";

const ReimbursementUpload = ({ updateSwiperHeight }: StepComponentProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const breakpoint = useBreakpoint();
  const { reimbursementRequestType, setUploadedDocuments } = useReimbursementRequestInfoStore();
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
    console.log(data, "--uploaded");
    setUploadedDocuments({ documents: data.documents });
    setCurrentStep(currentStep + 1);
  });

  return (
    <FormProvider {...methods}>
      <div className={`mm-reimbursement-upload mn-flex column gap-24 ${breakpoint}`}>
        <div className="mn-flex column gap-8">
          {reimbursementRequestType && 
            <IonLabel className="custom-form-name mn-font-lg bold">
              {reimbursementRequestType.title}{" "}Requirements
            </IonLabel>
          }
        </div>
        <div>
          <MNAccordionWrapper
            title="Required documents"
            defaultOpen={true}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="reimbursement-upload-description">
              <ol>
                <li className="reimbursement-upload-desc-item"> 
                  Charge slips or information itemized breakdown of charges (charges per item paid) 
                </li>
                <li className="reimbursement-upload-desc-item"> 
                  BIR-registered Official receipts, Sales Invoice or cash invoice with TIN 
                </li>
                <li className="reimbursement-upload-desc-item"> 
                  Medical Certificate indicating the diagnosis & procedure done 
                </li>
                <li className="reimbursement-upload-desc-item-last"> 
                  Police Report (for cases of assult & vehicular accidents) 
                </li>
              </ol>
            </div>
          </MNAccordionWrapper>
        </div>

        <MNMultiFileUploader
          name="documents"
          label="Upload file here:"
          isFormComponent
          updateSwiperHeight={updateSwiperHeight}
          onUploadStart={() => setIsUploading(true)}
          onUploadComplete={() => setIsUploading(false)}
          rules={{
            required: "Please upload required documents",
          }}
        />

      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
          <MNButton
            size="medium"
            color="primary"
            className={!isMobile ? "desktop-continue-button" : ""}
            disabled={!isValid || isUploading}
            onClick={onNext}
          >
            <IonLabel className="next-text">Next</IonLabel>
          </MNButton>
          <MNButton
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
            fill="outline"
            size="medium"
            onClick={() => {
              setCurrentStep(currentStep - 1);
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

import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./LoaUpload.scss";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useBreakpoint } from "utils/global";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { requirements } from "./config";
import MNMultiFileUploader from "components/forms/MNMultiFileUploader/MNMultiFileUploader";
import { useForm, FormProvider } from "react-hook-form";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";

interface LoaUploadForm {
  documents: File[];
}

interface LoaUploadProps {
  updateSwiperHeight?: () => void;
}

const LoaUpload = ({ updateSwiperHeight }: LoaUploadProps) => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const breakpoint = useBreakpoint();
  const { setUploadedDocuments } = useLoaRequestInfoStore();

  const methods = useForm<LoaUploadForm>({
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
      <div className={`mm-loa-home mn-flex column gap-24 ${breakpoint}`}>
        <div className="mn-flex column gap-8">
          <IonLabel className="custom-form-name mn-font-lg bold">
            Attach Doctors Request
          </IonLabel>
        </div>
        <div>
          <MNAccordionWrapper
            title="Required documents"
            defaultOpen={true}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-8">
              {requirements.lab.map((requirement, index) => (
                <div key={index} className="mn-flex gap-8 align-center">
                  <div className="requirement-number">{index + 1}.</div>
                  <IonLabel className="mn-text">{requirement}</IonLabel>
                </div>
              ))}
            </div>
          </MNAccordionWrapper>
        </div>

        <MNMultiFileUploader
          name="documents"
          label="Upload file here:"
          isFormComponent
          updateSwiperHeight={updateSwiperHeight}
          rules={{
            required: "Please upload required documents",
          }}
        />

        <div className="mn-flex column gap-12">
          <MNButton
            size="medium"
            color="primary"
            disabled={!isValid}
            onClick={onNext}
          >
            <IonLabel className="next-text">Next</IonLabel>
          </MNButton>
          <MNButton
            className="neutral"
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

export default LoaUpload;

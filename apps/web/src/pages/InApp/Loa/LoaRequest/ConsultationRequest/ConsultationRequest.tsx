import { IonLabel } from "@ionic/react";
import "./ConsultationRequest.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { /*useEffect,*/ useState } from "react";
import { iFormSearchDropdownProps } from "types/Global/global";
import { FormProvider, useForm } from "react-hook-form";
// import {
//   MNFormDateInputV2,
//   MNFormDateInputV2Props,
// } from "components/forms/MNFormDateInputV2/MNFormDateInputV2";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  HOSPITAL_DUMMY,
  SPECIALIZATION_DUMMY,
  PHYSICIAN_DUMMY,
  // PROCEDURE_DUMMY,
} from "../dummy";
// import { DEFAULT_MAX } from "utils/lib/validations";
import {
  MNFormTextArea,
  MNFormTextAreaProps,
} from "components/forms/MNFormTextArea/MNFormTextArea";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useBreakpoint } from "utils/global";
import MNMultiFileUploader from "components/forms/MNMultiFileUploader/MNMultiFileUploader";
export interface iLoaRequestForm {
  hospitalName: iFormSearchDropdownProps;
  specialization: iFormSearchDropdownProps;
  physician: iFormSearchDropdownProps;
  dateOfAvailment: number;
  chiefComplaint: string;
  procedure?: iFormSearchDropdownProps;
  documents: File[];
}

interface ConsultationRequestProps {
  updateSwiperHeight?: () => void;
}

const ConsultationRequest = ({
  updateSwiperHeight,
}: ConsultationRequestProps) => {
  const { 
    currentStep, 
    setCurrentStep,
    displayCurrentStep,
    setDisplayCurrentStep,
  } = useMNProgressStepperStore();
  const { 
    loaRequestInfo, 
    setLoaRequestInfo, 
    loaRequestType,
    changeProcedureType,
    setChangeProcedureType,
  } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const [isUploading, setIsUploading] = useState(false);

  const useFormMethods = useForm<iLoaRequestForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { watch } = useFormMethods;
  const isMobile = breakpoint !== "laptop";

  const hospitalNameField: MNFormSelectInputProps = {
    label: "Hospital Name",
    name: "hospitalName",
    type: "text",
    placeholder: "Select Hospital Name",
    selectOptions: Object.entries(HOSPITAL_DUMMY).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Select Hospital Name",
    },
    showRequiredMarker: true,
  };

  const specializationField: MNFormSelectInputProps = {
    label: "Doctor's Specialization",
    name: "specialization",
    type: "text",
    placeholder: "Select Doctor's Specialization",
    selectOptions: Object.entries(SPECIALIZATION_DUMMY).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Select Specialization",
    },
    showRequiredMarker: true,
    // showOptionalMarker: true,
  };

  const physicianField: MNFormSelectInputProps = {
    label: "Physician",
    name: "physician",
    type: "text",
    placeholder: "Select Physician",
    selectOptions: Object.entries(PHYSICIAN_DUMMY).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
        required: "Select Physician",
      },
    showRequiredMarker: true,
    // showOptionalMarker: true,
  };

  // const dateOfAvailmentField: MNFormDateInputV2Props = {
  //   label: "Expected Date of Availment",
  //   name: "dateOfAvailment",
  //   rules: {
  //     required: "This field is required.",
  //   },
  //   showRequiredMarker: true,
  // };

  const chiefComplaintField: MNFormTextAreaProps = {
    label: "Chief Complaint",
    name: "chiefComplaint",
    placeholder: "Enter Chief Complaint",
    maxlength: 500,
    rules: {
      required: "This field is required.",
      pattern: {
        value: /^[A-Za-z0-9 ñÑ.,'&-]*$/,
        message:
          "Only letters, numbers, spaces, commas, periods, apostrophes, ampersands, dashes, and 'ñ' are allowed.",
      },
    },
    showRequiredMarker: true,
  };

  // const procedureField: MNFormSelectInputProps = {
  //   label: "Procedure",
  //   name: "procedure",
  //   type: "text",
  //   placeholder: "Select Procedure",
  //   selectOptions: Object.entries(PROCEDURE_DUMMY).map(([key, value]) => {
  //     return {
  //       value: value.id,
  //       key: key,
  //       label: value.name,
  //     };
  //   }),
  //   rules: {
  //     required: "Select Procedure",
  //   },
  //   showRequiredMarker: true,
  // };

  const formValues = watch();
  const isFormValid =
    formValues.hospitalName &&
    formValues.specialization &&
    formValues.physician &&
    // formValues.dateOfAvailment &&
    formValues.chiefComplaint &&
    (loaRequestType?.value === "procedure"
      ? formValues.documents?.length > 0
      : true);

  const handleNext = () => {
    const formData = useFormMethods.getValues();
    const loaRequestInfoData = {
      ...loaRequestInfo,
      hospitalName: formData.hospitalName.label,
      specialization: formData.specialization?.label,
      physician: formData.physician?.label,
      // dateOfAvailment: formData.dateOfAvailment,
      chiefComplaint: formData.chiefComplaint,
      documents:
        loaRequestType?.value === "procedure" ? formData.documents : [],
    };
    setLoaRequestInfo(loaRequestInfoData);
    setCurrentStep(currentStep + 1);
    setDisplayCurrentStep(displayCurrentStep + 1);
  };

  // useEffect(() => {
  //   console.log("loaRequestInfo--", loaRequestType);
  // });

  return (
    <div
      className={`consultation-request-type-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="dark mn-flex gap-8 column">
        <IonLabel className="consultation-request-type-form-title bold mn-font-lg">
          {" "}
          {loaRequestType?.value === "consultation"
            ? "Request LOA Consultation"
            : loaRequestType?.value === "maternity"
            ? "Request LOA Maternity"
            : "Request Details"}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please make sure that all details are correct{" "}
        </IonLabel>
      </div>
      {loaRequestType?.value === "procedure" && (
        <div className="request-selected-procedure-container mn-flex column">
          <IonLabel className="mn-key-text-no-weight medium">
            Selected procedure
          </IonLabel>
          <IonLabel className="mn-text no-weight-16 bold">
            {loaRequestInfo?.procedure}
          </IonLabel>
        </div>
      )}
      <div className="mn-flex gap-16 column">
        <FormProvider {...useFormMethods}>
          <div className="mn-flex gap-24 column">
            <MNFormSelectInput
              {...hospitalNameField}
              isFormComponent
              useCustomLabel={true}
            />
            <MNFormSelectInput
              {...specializationField}
              isFormComponent
              useCustomLabel={true}
            />
            <MNFormSelectInput
              {...physicianField}
              isFormComponent
              useCustomLabel={true}
            />
            {/* <MNFormDateInputV2
              {...dateOfAvailmentField}
              isFormComponent
              useCustomLabel={true}
            /> */}
            <MNFormTextArea {...chiefComplaintField} isFormComponent />
            {loaRequestType?.value === "procedure" && (
              <>
                {/* <MNFormSelectInput
                  {...procedureField}
                  isFormComponent
                  useCustomLabel={true}
                /> */}

                <MNMultiFileUploader
                  key={loaRequestInfo?.procedure}
                  name="documents"
                  label="Doctor's Request"
                  isFormComponent
                  updateSwiperHeight={updateSwiperHeight}
                  onUploadStart={() => setIsUploading(true)}
                  onUploadComplete={() => {
                    setIsUploading(false);
                    setChangeProcedureType(false);
                  }}
                  useCustomLabel={true}
                  rules={{
                    required: "Please upload required documents",
                  }}
                  showRequiredMarker={true}
                />
              </>
            )}
          </div>
        </FormProvider>
      </div>
      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          className={!isMobile ? "desktop-continue-button" : ""}
          disabled={
            !isFormValid ||
            (loaRequestType?.value === "procedure" && isUploading) || 
            changeProcedureType
          }
          onClick={() => {
            handleNext();
          }}
        >
          <IonLabel className="next-text">Next</IonLabel>
        </MNButton>
        <MNButton
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          fill="outline"
          size="medium"
          onClick={() => {
            setCurrentStep(currentStep - 1);
            setDisplayCurrentStep(displayCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ConsultationRequest;

import { IonLabel } from "@ionic/react";
import "./ConsultationRequest.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useEffect } from "react";
import { iFormSearchDropdownProps } from "types/Global/global";
import { FormProvider, useForm } from "react-hook-form";
import {
  MNFormDateInputV2,
  MNFormDateInputV2Props,
} from "components/forms/MNFormDateInputV2/MNFormDateInputV2";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { HOSPITAL_DUMMY, SPECIALIZATION_DUMMY, DOCTOR_DUMMY } from "../dummy";
// import { DEFAULT_MAX } from "utils/lib/validations";
import {
  MNFormTextArea,
  MNFormTextAreaProps,
} from "components/forms/MNFormTextArea/MNFormTextArea";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useBreakpoint } from "utils/global";
export interface iLoaRequestForm {
  hospitalName: iFormSearchDropdownProps;
  specialization: iFormSearchDropdownProps;
  requestingDoctor: iFormSearchDropdownProps;
  dateOfAvailment: number;
  chiefComplaint: string;
}

const ConsultationRequest = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const { loaRequestInfo, setLoaRequestInfo } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();

  const useFormMethods = useForm<iLoaRequestForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { watch } = useFormMethods;

  const hospitalNameField: MNFormSelectInputProps = {
    label: "Hospital Name",
    name: "hospitalName",
    type: "text",
    placeholder: "Select Hospital",
    selectOptions: Object.entries(HOSPITAL_DUMMY).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Select Hospital",
    },
    showRequiredMarker: true,
  };

  const specializationField: MNFormSelectInputProps = {
    label: "Specialization",
    name: "specialization",
    type: "text",
    placeholder: "Select Specialization",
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
  };

  const requestingDoctorField: MNFormSelectInputProps = {
    label: "Name of Requesting Doctor",
    name: "requestingDoctor",
    type: "text",
    placeholder: "Select Doctor",
    selectOptions: Object.entries(DOCTOR_DUMMY).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    // rules: {
    //     required: "Select Doctor",
    //   },
    showRequiredMarker: false,
    showOptionalMarker: true,
  };

  const dateOfAvailmentField: MNFormDateInputV2Props = {
    label: "Date of Availment",
    name: "dateOfAvailment",
    rules: {
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };

  const chiefComplaintField: MNFormTextAreaProps = {
    label: "Chief Complaint",
    name: "chiefComplaint",
    placeholder: "Enter Chief Complaint",
    // maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };

  const formValues = watch();
  const isFormValid =
    formValues.hospitalName &&
    formValues.specialization &&
    formValues.dateOfAvailment &&
    formValues.chiefComplaint;

  const handleNext = () => {
    const formData = useFormMethods.getValues();
    const loaRequestInfoData = {
      hospitalName: formData.hospitalName.label,
      specialization: formData.specialization.label,
      requestingDoctor: formData.requestingDoctor?.label || null,
      dateOfAvailment: formData.dateOfAvailment,
      chiefComplaint: formData.chiefComplaint,
    };
    setLoaRequestInfo(loaRequestInfoData);

    setCurrentStep(currentStep + 1);
  };
  useEffect(() => {
    console.log("loaRequestInfo--", loaRequestInfo);
  }, [loaRequestInfo]);

  return (
    <div
      className={`consultation-request-type-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="dark mn-flex gap-8 column">
        <IonLabel className="consultation-request-type-form-title bold mn-font-lg">
          {" "}
          LOA Consultation Request{" "}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please make sure that all details are correct{" "}
        </IonLabel>
      </div>
      <div className="mn-flex gap-16 column">
        <FormProvider {...useFormMethods}>
          <div className="fields-container">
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
              {...requestingDoctorField}
              isFormComponent
              useCustomLabel={true}
            />
            <MNFormDateInputV2
              {...dateOfAvailmentField}
              isFormComponent
              useCustomLabel={true}
            />
            <MNFormTextArea {...chiefComplaintField} isFormComponent />
          </div>
        </FormProvider>
      </div>
      <div className="mn-flex column gap-12">
        <MNButton
          size="medium"
          color="primary"
          disabled={!isFormValid}
          onClick={() => {
            handleNext();
          }}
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
  );
};

export default ConsultationRequest;

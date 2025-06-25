import { IonLabel } from "@ionic/react";
import "./LoaConsultationRequest.scss";
import { MNButton } from "components/MNButton/MNButton";
import { 
  useEffect, 
  useState 
} from "react";
import { iFormSearchDropdownProps } from "types/Global/global";
import { FormProvider, useForm } from "react-hook-form";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  // HOSPITAL_DUMMY,
  SPECIALIZATION_DUMMY,
  PHYSICIAN_DUMMY,
} from "../dummy";
import {
  MNFormTextArea,
  MNFormTextAreaProps,
} from "components/forms/MNFormTextArea/MNFormTextArea";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useBreakpoint } from "utils/global";
import MNMultiFileUploader from "components/forms/MNMultiFileUploader/MNMultiFileUploader";
import {
  allowAlphaNumericWithSymbols,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import 
  MNFormSearchAutoComplete, 
  { MNFormSearchAutoCompleteProps } 
from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useDebouncedValue } from "utils/hooks/useDebouncedValue";
import { useQuery } from "@tanstack/react-query";
import { getHospitalList } from "services/loa-reimbursement/loaRequest";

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

const LoaConsultationRequest = ({
  updateSwiperHeight,
}: ConsultationRequestProps) => {
  const {
    loaRequestInfo,
    setLoaRequestInfo,
    loaRequestType,
    changeProcedureType,
    setChangeProcedureType,
    loaCurrentStep,
    setFacilityCode,
    setLoaCurrentStep,
  } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const [isUploading, setIsUploading] = useState(false);
  const [hospitalSearchValue/*, setHospitalSearchValue*/] = useState<string>("");
  const debouncedHospitalSearch = useDebouncedValue(hospitalSearchValue, 300);

  const useFormMethods = useForm<iLoaRequestForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { watch } = useFormMethods;
  const isMobile = breakpoint !== "laptop";

  const { data: hospitals = [], isLoading } = useQuery({
    queryKey: ["hospitals", debouncedHospitalSearch],
    queryFn: () =>
      getHospitalList({
        searchValue: debouncedHospitalSearch,
        pageNumber: 1,
        displayPerPage: 757,
      }),
    enabled: typeof debouncedHospitalSearch === "string",
  });

  const hospitalNameField: MNFormSearchAutoCompleteProps = {
    label: "Hospital Name",
    name: "hospitalName",
    type: "text",
    placeholder: "Select Hospital Name",
    selectOptions: hospitals.map((hospital, idx) => ({
      key: `${hospital.facilityCode}-${idx}`,
      value: hospital.facilityCode,
      label: hospital.facilityName,
    })),
    rules: {
      required: "Select Hospital Name",
    },
    showRequiredMarker: true,
    updateSwiperHeight: () => updateSwiperHeight?.(),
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
    updateSwiperHeight: () => updateSwiperHeight?.(),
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
    updateSwiperHeight: () => updateSwiperHeight?.(),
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
      // pattern: {
      //   value: /^[A-Za-z0-9 ñÑ.,'&-]*$/,
      //   message: "Invalid input value",
      // },
    },
    onKeyDown: allowAlphaNumericWithSymbols,
    onPaste: handlePasteAlphaNumericWithSymbols,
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
    
    console.log("loaRequestInfo--", formData.hospitalName);
    setFacilityCode(Number(formData.hospitalName.value))
    setLoaRequestInfo(loaRequestInfoData);
    setLoaCurrentStep(loaCurrentStep + 1);
  };

  // useEffect(() => {
  //   console.log("loaRequestInfo--", formData.hospitalName.label);
  // });

  useEffect(() => {
    // console.log("hospitals--", hospitals);
    if (typeof debouncedHospitalSearch !== "string") return;
    const searchTerm = debouncedHospitalSearch.toLowerCase();
    if (!searchTerm || hospitals.length === 0) return;
  }, [hospitals, debouncedHospitalSearch]);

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
            <MNFormSearchAutoComplete
              {...hospitalNameField}
              queryLoading={isLoading}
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
            setLoaCurrentStep(loaCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default LoaConsultationRequest;

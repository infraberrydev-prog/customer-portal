import { IonLabel } from "@ionic/react";
import "./LoaConsultationRequest.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useRef, useEffect, useState } from "react";
import { iFormSearchDropdownProps } from "types/Global/global";
import { FormProvider, useForm } from "react-hook-form";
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
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
} from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useDebouncedValue } from "utils/hooks/useDebouncedValue";
import { useQuery } from "@tanstack/react-query";
import {
  getHospitalList,
  getSpecializationList,
  getDoctorList,
} from "services/loa-reimbursement/loaRequest";
import { isEmpty } from "lodash";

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
    setPhysicianCode,
    setLoaCurrentStep,
  } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const [isUploading, setIsUploading] = useState(false);

  const [hospitalSearchValue /*, setHospitalSearchValue*/] =
    useState<string>("");
  const debouncedHospitalSearch = useDebouncedValue(hospitalSearchValue, 300);
  const [specializationSearchValue /*, setSpecializationSearchValue*/] =
    useState<string>("");
  const debouncedSpecializationSearch = useDebouncedValue(
    specializationSearchValue,
    300
  );
  const [physicianSearchValue /*, setHospitalSearchValue*/] =
    useState<string>("");
  const debouncedPhysicianSearch = useDebouncedValue(physicianSearchValue, 300);

  const useFormMethods = useForm<iLoaRequestForm>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { watch } = useFormMethods;
  const isMobile = breakpoint !== "laptop";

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

  const { data: hospitals = [], isLoading: isLoadingHospitals } = useQuery({
    queryKey: ["hospitals", debouncedHospitalSearch],
    queryFn: () =>
      getHospitalList({
        searchValue: debouncedHospitalSearch,
        // pageNumber: 1,
        // displayPerPage: 757,
      }),
    enabled: typeof debouncedHospitalSearch === "string",
  });

  const { data: specializations = [], isLoading: isLoadingSpecializations } =
    useQuery({
      queryKey: ["specializations", debouncedSpecializationSearch],
      queryFn: () =>
        getSpecializationList({
          facilityCode: formValues?.hospitalName?.value?.toString() || "",
          //facilityCode: "880000000009092",
          searchValue: debouncedSpecializationSearch,
          // pageNumber: 1,
          // displayPerPage: 258,
        }),
      enabled:
        typeof debouncedSpecializationSearch === "string" &&
        !isEmpty(formValues?.hospitalName?.value) &&
        !!isEmpty(formValues?.specialization?.value),
    });

  const { data: physicians = [], isLoading: isLoadingPhysicians } = useQuery({
    queryKey: ["physicians", debouncedPhysicianSearch],
    queryFn: () =>
      getDoctorList({
        facilityCode: formValues?.hospitalName?.value?.toString() || "",
        //facilityCode: "880000000009092",
        specialization: formValues.specialization.label.toString() || "",
        //specialization: "INTERNAL MEDICINE",
        searchValue: debouncedPhysicianSearch,
        // pageNumber: 1,
        // displayPerPage: 10,
      }),
    enabled:
      typeof debouncedPhysicianSearch === "string" &&
      !isEmpty(formValues?.specialization?.value) &&
      !!isEmpty(formValues?.physician?.value),
  });

  const hospitalNameField: MNFormSearchAutoCompleteProps = {
    label: "Hospital Name",
    name: "hospitalName",
    type: "text",
    placeholder: "Select Hospital Name",
    selectOptions: hospitals.slice(0, 20).map((hospital, idx) => ({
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

  const specializationField: MNFormSearchAutoCompleteProps = {
    label: "Doctor's Specialization",
    name: "specialization",
    type: "text",
    placeholder: "Select Doctor's Specialization",
    disabled: !!isEmpty(formValues.hospitalName?.value),
    selectOptions: specializations.slice(0, 20).map((special, idx) => ({
      key: `${special.id}-${idx}`,
      value: special.code,
      label: special.description,
    })),
    rules: {
      required: "Select Specialization",
    },
    showRequiredMarker: true,
    // showOptionalMarker: true,
    updateSwiperHeight: () => updateSwiperHeight?.(),
  };

  const physicianField: MNFormSearchAutoCompleteProps = {
    label: "Physician",
    name: "physician",
    type: "text",
    placeholder: "Select Physician",
    disabled: !!isEmpty(formValues.specialization?.value),
    selectOptions: physicians.slice(0, 20).map((doctor, idx) => ({
      key: `${doctor.externalId}-${idx}`,
      value: doctor.externalId.toString(),
      label:
        doctor?.firstName +
        " " +
        doctor?.middleName +
        " " +
        doctor?.lastName +
        " " +
        doctor?.suffix,
    })),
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

    // console.log("loaRequestInfo--", formData.specialization);
    setFacilityCode(Number(formData.hospitalName.value));
    setPhysicianCode(formData.physician?.value?.toString() || null);
    setLoaRequestInfo(loaRequestInfoData);
    setLoaCurrentStep(loaCurrentStep + 1);
  };

  // useEffect(() => {
  //   console.log("loaRequestInfo--", formData.hospitalName.label);
  // });
  const previousTypeRef = useRef<string | null>(null);
  useEffect(() => {
    if (previousTypeRef.current !== loaRequestType?.value) {
      useFormMethods.reset({
        hospitalName: undefined,
        specialization: undefined,
        physician: undefined,
        chiefComplaint: "",
        documents: [],
      });
      previousTypeRef.current = loaRequestType?.value ?? null;
    }
  }, [loaRequestType?.value]);

  console.log("loaRequestInfxzxzxo--", specializations);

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
              queryLoading={isLoadingHospitals}
            />
            <MNFormSearchAutoComplete
              {...specializationField}
              queryLoading={isLoadingSpecializations}
            />
            <MNFormSearchAutoComplete
              {...physicianField}
              queryLoading={isLoadingPhysicians}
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

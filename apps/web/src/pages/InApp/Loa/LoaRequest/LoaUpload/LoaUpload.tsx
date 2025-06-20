import { IonLabel, IonSearchbar } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./LoaUpload.scss";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useBreakpoint } from "utils/global";
import { useForm, FormProvider } from "react-hook-form";
import {
  LoaRequestInfoType,
  useLoaRequestInfoStore,
} from "../useLoaRequestInfoStore";
import { PROCEDURE_DUMMY } from "../dummy";
import { useEffect, useState } from "react";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { DEFAULT_MAX } from "utils/lib/validations";
import MNPagination from "components/MNPagination/MNPagination";
import { isEmpty } from "lodash";

interface LoaUploadForm {
  documents: File[];
}
// interface LoaUploadProps {
//   updateSwiperHeight?: () => void;
// }
const LoaUpload = () => {
  const { 
    currentStep, 
    setCurrentStep,
    displayCurrentStep,
    setDisplayCurrentStep,
  } = useMNProgressStepperStore();
  const breakpoint = useBreakpoint();
  const { 
    loaRequestInfo, 
    setLoaRequestInfo, 
    setUploadedDocuments,
    setChangeProcedureType,
  } = useLoaRequestInfoStore();
  const {
    page,
    handleSetPage,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();
  const { handleSetSearchValue, searchValue } = useMNTableUtil();
  const [selectedProcedureId, setSelectedProcedureId] = useState<number | null>(null);
  const isMobile = breakpoint !== "laptop";

  const methods = useForm<LoaUploadForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const {
    handleSubmit,
    // formState: { isValid },
  } = methods;

  const onNext = handleSubmit(() => {
    // console.log(data, "--uploaded");
    setCurrentStep(currentStep + 1);
    setDisplayCurrentStep(displayCurrentStep + 1);
    setChangeProcedureType(true);
    setUploadedDocuments(null);
  });

  const handleSelectProcedure = (procedure: { id: number; name: string }) => {
    setSelectedProcedureId(procedure.id);
    setLoaRequestInfo({
      ...(loaRequestInfo || {}),
      procedure: procedure.name,
    } as LoaRequestInfoType);
  };

  useEffect(() => {
    console.log("loaRequestInfo--", loaRequestInfo);
  }, [loaRequestInfo]);

  const startIndex = (page - 1) * 10;
  const endIndex = startIndex + 10;
  const displayedProcedures = PROCEDURE_DUMMY.slice(startIndex, endIndex); //for POC only. not the correct approach in integration

  return (
    <FormProvider {...methods}>
      <div className={`mm-loa-upload mn-flex column gap-24 ${breakpoint}`}>
        <div className="loa-request-type-form-title-desc dark mn-flex gap-8">
          <IonLabel className="loa-request-type-form-title mn-font-lg bold">
            Request LOA Procedure
          </IonLabel>
          <IonLabel className="mn-text description">
            {" "}
            Select a procedure you want to avail{" "}
          </IonLabel>
        </div>
        <div>
          <div className="mn-flex w-full procedure-search-container">
            <IonSearchbar
              placeholder="Search Procedure Name"
              className="search-input-loa"
              onIonInput={({ detail: { value } }) => {
                handleSetPage(1);
                handleSetSearchValue(value ?? "");
              }}
              value={searchValue}
              maxlength={DEFAULT_MAX}
            />
          </div>
        </div>

        <div className="procedure-container mn-flex column gap-16">
          <div className="procedure-table mn-flex column gap-16">
            {displayedProcedures.map((procedure) => (
              <MNButton
                key={procedure.id}
                className={`procedure-item ${
                  selectedProcedureId === procedure.id ? "selected" : ""
                }`}
                fill="outline"
                onClick={() => handleSelectProcedure(procedure)}
              >
                <div className="mn-flex w-full">
                  <IonLabel className="procedure-name">
                    {procedure.name}
                  </IonLabel>
                </div>
              </MNButton>
            ))}
          </div>
          <div className="pagination-wrapper-section">
            <MNPagination
              totalRows={PROCEDURE_DUMMY.length}
              currentPage={page ?? 1}
              totalPages={Math.ceil(PROCEDURE_DUMMY.length / 10)}
              onNextPage={handleNextPage}
              onPrevPage={handlePrevPage}
              onPageClick={handPageClick}
              displayPerPage={10}
            ></MNPagination>
          </div>
        </div>

        <div className="selected-procedure-container mn-flex column">
          <IonLabel className="mn-key-text-no-weight medium">
            Selected procedure
          </IonLabel>
          <IonLabel
            className={`mn-text no-weight-16 bold ${
              !loaRequestInfo?.procedure ? "no-selection" : ""
            }`}
          >
            {loaRequestInfo?.procedure || "None selected"}
          </IonLabel>
        </div>

        <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
          <MNButton
            size="medium"
            color="primary"
            className={!isMobile ? "desktop-continue-button" : ""}
            disabled={isEmpty(loaRequestInfo?.procedure)}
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
              setCurrentStep(currentStep - 1);
              setDisplayCurrentStep(displayCurrentStep - 1);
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

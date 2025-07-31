import { IonLabel, IonSearchbar, IonSpinner } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./LoaUpload.scss";
import { useBreakpoint } from "utils/global";
import { useForm, FormProvider } from "react-hook-form";
import {
  LoaRequestInfoType,
  useLoaRequestInfoStore,
} from "../useLoaRequestInfoStore";
import { useState } from "react";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { DEFAULT_MAX } from "utils/lib/validations";
import MNPagination from "components/MNPagination/MNPagination";
import { isEmpty } from "lodash";
import { useDebouncedValue } from "utils/hooks/useDebouncedValue";
import { useQuery } from "@tanstack/react-query";
import { getProcedures } from "services/loa-reimbursement/loaRequest";
import {
  allowAlphaNumericWithSymbols,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

interface LoaUploadForm {
  documents: File[];
}

const LoaUpload = () => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const {
    loaRequestInfo,
    setLoaRequestInfo,
    setUploadedDocuments,
    setChangeProcedureType,
    loaCurrentStep,
    setLoaCurrentStep,
  } = useLoaRequestInfoStore();
  const itemsPerPage = isMobile ? 5 : 10;
  const { 
    page, 
    handleSetPage, 
    handPageClick, 
    handleNextPage, 
    handlePrevPage 
  } = useMNPagination();
  const { handleSetSearchValue, searchValue } = useMNTableUtil();
  const debouncedSearchValue = useDebouncedValue(searchValue, 300);
  const [selectedProcedureId, setSelectedProcedureId] = useState<string | null>(null);

  const methods = useForm<LoaUploadForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { handleSubmit } = methods;

  const onNext = handleSubmit(() => {
    // console.log(data, "--uploaded");
    setLoaCurrentStep(loaCurrentStep + 1);
    setChangeProcedureType(true);
    setUploadedDocuments(null);
  });

  const handleSelectProcedure = (procedure: { id: string; name: string }) => {
    setSelectedProcedureId(procedure.id);
    setLoaRequestInfo({
      ...(loaRequestInfo || {}),
      procedure: procedure.name,
      cptCode: procedure.id,
    } as LoaRequestInfoType);
  };

  const { 
    error,
    isError,
    data: procedureResponse, 
    isLoading 
  } = useQuery({
    queryKey: ["procedures", debouncedSearchValue, page],
    queryFn: () => getProcedures(debouncedSearchValue, itemsPerPage, page),
    enabled: !!debouncedSearchValue || searchValue === "",
  });

  useMNDisplayError({
    isError,
    error,
  });

  const procedures = procedureResponse?.data ?? [];
  const totalRows = procedureResponse?.meta?.totalNumber ?? 0;
  const totalPages = procedureResponse?.meta?.totalPages ?? 1;

  return (
    <FormProvider {...methods}>
      <div className={`mm-loa-upload mn-flex column gap-24 ${breakpoint}`}>
        <div className="loa-request-type-form-title-desc dark mn-flex gap-8">
          <IonLabel className="loa-request-type-form-title mn-font-lg bold">
            Request LOA Procedure
          </IonLabel>
          <IonLabel className="mn-text description">
            Select a procedure you want to avail
          </IonLabel>
        </div>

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
            onKeyDown={allowAlphaNumericWithSymbols}
            onPaste={handlePasteAlphaNumericWithSymbols}
          />
        </div>

        <div
          className={`procedure-container mn-flex column gap-24 ${breakpoint}`}
        >
          <div className="procedure-table mn-flex column gap-16">
            {isLoading ? (
              <div className="center-spinner">
                <IonSpinner color="primary" />
              </div>
            ) : (
              procedures.map((procedure) => (
                <MNButton
                  key={procedure.cpt_code}
                  className={`procedure-item ${
                    selectedProcedureId === procedure.cpt_code ? "selected" : ""
                  }`}
                  fill="outline"
                  onClick={() =>
                    handleSelectProcedure({
                      id: procedure.cpt_code,
                      name: procedure.description,
                    })
                  }
                >
                  <div className="mn-flex w-full">
                    <IonLabel className="procedure-name">
                      {procedure.description}
                    </IonLabel>
                  </div>
                </MNButton>
              ))
            )}
          </div>

          <div className="pagination-wrapper-section">
            {isLoading && !isMobile ? (
              <div className="center-spinner">
                <IonSpinner color="primary" />
              </div>
            ) : (
              <MNPagination
                totalRows={totalRows}
                currentPage={page}
                totalPages={totalPages}
                onNextPage={handleNextPage}
                onPrevPage={handlePrevPage}
                onPageClick={handPageClick}
                displayPerPage={itemsPerPage}
              />
            )}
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
              setLoaCurrentStep(loaCurrentStep - 1);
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

import "./LoaRequestType.scss";
import { IonLabel, IonSpinner } from "@ionic/react";
import { useState } from "react";
import { useBreakpoint } from "utils/global";
import { useQuery } from "@tanstack/react-query";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { getCoverageData } from "services/loa-reimbursement/loaRequest";
import { MNButton } from "components/MNButton/MNButton";
import { CoverageRequest } from "types/Loa/Loa";
import LoaUpload from "../LoaUpload/LoaUpload";
import LoaConsultationRequest from "../LoaConsultationRequest/LoaConsultationRequest";
import LoaRequestSummary from "../LoaRequestSummary/LoaRequestSummary";
import LoaRequestSent from "../LoaRequestSummary/LoaRequestSent/LoaRequestSent";
import LOA_REQUEST_TYPES from "../config";

const LoaRequestType = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const breakpoint = useBreakpoint();
  const {
    confirmDetailsInfo,
    loaRequestType,
    setLoaRequestType,
    loaSteps,
    setLoaSteps,
    loaCurrentStep,
    setLoaCurrentStep,
    setLoaTotalSteps,
    loaRequestor,
  } = useLoaRequestInfoStore();
  const isMobile = breakpoint !== "laptop";

  const payload: CoverageRequest = {
    accountCode: loaRequestor?.accountCode ?? "",
    memberId: loaRequestor?.externalId ?? "",
    cardNo: loaRequestor?.cardNo ?? "",
    availmentType: "LOA",
  };

  const { 
    isError,
    error,
    isLoading,
    isRefetching,
    data: coverages,
  } = useQuery({
    queryKey: ["GET_COVERAGE_DATA", payload],
    queryFn: () => getCoverageData(payload),
    enabled: !!payload.accountCode && !!payload.memberId,
  });

  useMNDisplayError({
    isError,
    error,
  });

  const handleNext = () => {
    if (loaRequestType?.name === LOA_REQUEST_TYPES.procedure.description) {
      setLoaTotalSteps(5);
    } else {
      setLoaTotalSteps(4);
    }
    setLoaCurrentStep(loaCurrentStep + 1);
  };

  const handleSelectType = (index: number) => {
    setSelectedIndex(index);
    const selectedType = coverages?.[index];
    setLoaRequestType({
      code: selectedType?.code,
      name: selectedType?.name,
    });

    const baseSteps = loaSteps.slice(0, 3);

    if (
      selectedType?.name?.toLowerCase() ===
      LOA_REQUEST_TYPES.procedure.description.toLowerCase()
    ) {
      setLoaSteps([
        ...baseSteps,
        LoaUpload,
        LoaConsultationRequest,
        LoaRequestSummary,
        LoaRequestSent,
      ]);
    } else {
      setLoaSteps([
        ...baseSteps,
        LoaConsultationRequest,
        LoaRequestSummary,
        LoaRequestSent,
      ]);
    }
  };

  return (
    <div className={`loa-request-type-container mn-flex column gap-24 ${breakpoint}`}>
      <div className="loa-request-type-form-title-desc dark mn-flex gap-8">
        <IonLabel className="loa-request-type-form-title mn-font-lg bold">
          Request LOA
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please select the type of claim for your LOA request{" "}
        </IonLabel>
      </div>
      <div className="mn-flex column loa-request-type-custom-gap">
        {isLoading || isRefetching ? (
          <div className="single-loading-spinner">
            <IonSpinner color="primary" className="loa-button-spinner" />
          </div>
        ) : (
          coverages
            ?.filter((loa) => {
              if (loa.code === "maternity") {
                return confirmDetailsInfo?.memberInformation?.gender === "F";
              }
              return true;
            })
            .map((loa, index) => (
              <MNButton
                key={index}
                className={`loa-request-type-mm-loa-home-button ${
                  selectedIndex === index ? "selected" : ""
                }`}
                fill="outline"
                onClick={() => handleSelectType(index)}
              >
                <div className="mn-flex column loa-request-type-button-content-wrapper align-left">
                  <IonLabel className="mn-text no-weight-16 bold">
                    {loa.name}
                  </IonLabel>
                  <IonLabel className="medium mn-key-text-no-weight">
                    {loa.description}
                  </IonLabel>
                </div>
              </MNButton>
            )
          ))}
      </div>
      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          disabled={selectedIndex === null}
          className={!isMobile ? "desktop-continue-button" : ""}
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

export default LoaRequestType;

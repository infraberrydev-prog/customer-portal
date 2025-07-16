import "./ReimbursementRequestType.scss";
import { useState } from "react";
import { IonLabel, IonSpinner } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
// import { Reimbursement_TYPES } from "../useReimbursmentRequestInfoStore";
import { useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";
import { useQuery } from "@tanstack/react-query";
import {
  getReimbursementRequestTypes,
  getReimbursementRequiredDocs,
} from "services/loa-reimbursement/reimbursementRequest";
import { useAuthStore } from "stores/global/auth";
import { isPlanUnderWindowPeriod } from "utils/lib/planUtils";
import { EMERGENCY_NAME, renameEmergencyForWindowPeriod } from "../dummy";

const ReimbursementRequestType = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const {
    setReimbursementRequestType,
    setUploadedDocuments,
    setChangeReimbursementType,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
    selectedExternalId,
    reimbursementRequestor,
  } = useReimbursementRequestInfoStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { isDependentAccount, authUser } = useAuthStore();

  const externalId = isDependentAccount
    ? authUser?.profile?.id
    : selectedExternalId;

  const { data: requestTypes = [] } = useQuery({
    queryKey: ["GET_REIMBURSEMENT_REQUEST_TYPES", externalId],
    queryFn: () => getReimbursementRequestTypes(externalId || ""),
    retry: 0,
    enabled: !!externalId,
  });

  const handleNext = () => {
    setReimbursementCurrentStep(reimbursementCurrentStep + 1);
  };

  const handleSelectType = async (index: number) => {
    setSelectedIndex(index);
    const selectedType = requestTypes[index];
    const documents = await getReimbursementRequiredDocs(selectedType.name);
    setReimbursementRequestType({
      title: selectedType.name,
      value: selectedType.name.toLowerCase(),
      description: selectedType.description,
      documents,
    });
    setChangeReimbursementType(true);
    setUploadedDocuments(null);
  };

  const isInWindowPeriod = isPlanUnderWindowPeriod(
    reimbursementRequestor?.plan,
    reimbursementRequestor?.policyStatus
  );

  return (
    <div
      className={`reimbursement-request-type-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="reimbursement-request-type-form-title-desc dark mn-flex gap-8">
        <IonLabel className="reimbursement-request-type-form-title mn-font-lg bold">
          Reimbursement Request
        </IonLabel>
        <IonLabel className="mn-text desc">
          {" "}
          Please select the type of claim for your reimbursement request{" "}
        </IonLabel>
      </div>
      <div className="mn-flex column gap-8">
        {requestTypes && requestTypes.length > 0 ? (
          requestTypes.map((reimbursement, index) => {
            if (!reimbursement) return <></>;
            if (
              isInWindowPeriod &&
              // TODO: HARD CODED - This should be handled by BE as the list of types are retrieved from BE (index or name may change)
              !reimbursement.name
                .toLowerCase()
                .includes(EMERGENCY_NAME.toLowerCase())
            )
              return <></>;
            return (
              <MNButton
                key={index}
                className={`reimbursement-request-type-mm-reimbursement-home-button ${
                  selectedIndex === index ? "selected" : ""
                }`}
                fill="outline"
                onClick={() => handleSelectType(index)}
              >
                <div className="mn-flex column gap-4 reimbursement-request-type-button-content-wrapper">
                  <IonLabel
                    className={
                      isMobile
                        ? "mn-text no-weight-14 bold"
                        : "mn-text no-weight-16 bold"
                    }
                  >
                    {renameEmergencyForWindowPeriod(
                      isInWindowPeriod,
                      reimbursement.name
                    )}
                  </IonLabel>
                  <IonLabel className="medium mn-key-text-no-weight">
                    {reimbursement.description}
                  </IonLabel>
                </div>
              </MNButton>
            );
          })
        ) : (
          <div className="center-spinner">
            <IonSpinner color="primary" />
          </div>
        )}
      </div>
      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          className={!isMobile ? "desktop-continue-button" : ""}
          disabled={selectedIndex === null}
          onClick={() => {
            handleNext();
          }}
        >
          <IonLabel className="next-text"> Next </IonLabel>
        </MNButton>
        <MNButton
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          fill="outline"
          size="medium"
          onClick={() => {
            setReimbursementCurrentStep(reimbursementCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text"> Previous </IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ReimbursementRequestType;

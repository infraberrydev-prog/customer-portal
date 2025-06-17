import { IonLabel } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./ConfirmDetails.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import {
  CARD_FIELDS,
  dummyMemberDetails,
  iLoaMemberDetails,
  MEMBER_FIELDS,
} from "../dummy";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useEffect } from "react";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
interface ConfirmDetailsProps {
  updateSwiperHeight?: () => void;
}

const ConfirmDetails = ({ updateSwiperHeight }: ConfirmDetailsProps) => {
  const { isDependentAccount } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const { requestorInfo, confirmDetailsInfo, setConfirmDetailsInfo } =
    useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const memberDetails: iLoaMemberDetails | undefined = isDependentAccount
    ? dummyMemberDetails[3] // Directly get dependent data
    : requestorInfo?.externalId !== undefined
    ? dummyMemberDetails[Number(requestorInfo.externalId)]
    : undefined;
  // -1 is implemented for array indexing, POC workaround will fix when integration
  const isMobile = breakpoint !== "laptop";

  useEffect(() => {
    console.log("memberDetails--", memberDetails);
  }, [memberDetails]);
  const renderMemberFields = () => {
    if (!memberDetails) {
      return (
        <IonLabel className="mn-text">No member details available</IonLabel>
      );
    }

    const formatValue = (value: string | number | null | undefined): string => {
      if (value === null || value === undefined) return "";
      return String(value);
    };

    if (isMobile) {
      return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
        if (field.group === "special") {
          const nextField = MEMBER_FIELDS[index + 1];
          if (nextField?.group === "special") {
            acc.push(
              <div
                key={`special-row-${index}`}
                className="mn-flex confirm-identity-row"
              >
                <MNKeyValuePair
                  className="row-item mn-flex"
                  keyText={field.keyText}
                  value={formatValue(memberDetails[field.field])}
                  useCustomStyle={true}
                />
                <MNKeyValuePair
                  className="row-item mn-flex"
                  keyText={nextField.keyText}
                  value={formatValue(memberDetails[nextField.field])}
                  useCustomStyle={true}
                />
              </div>
            );
          }
        } else if (!field.group) {
          acc.push(
            <MNKeyValuePair
              key={`field-${index}`}
              className="row-item mn-flex"
              keyText={field.keyText}
              value={formatValue(memberDetails[field.field])}
              useCustomStyle={true}
            />
          );
        }
        return acc;
      }, []);
    }

    // Laptop view - pair all fields regardless of group
    return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (index % 2 === 0) {
        const nextField = MEMBER_FIELDS[index + 1];
        acc.push(
          <div key={`row-${index}`} className="mn-flex row between">
            <MNKeyValuePair
              className="custom-item mn-flex"
              keyText={field.keyText}
              value={formatValue(memberDetails[field.field])}
              useCustomStyle={true}
            />
            {nextField && (
              <MNKeyValuePair
                className="custom-item mn-flex"
                keyText={nextField.keyText}
                value={formatValue(memberDetails[nextField.field])}
                useCustomStyle={true}
              />
            )}
          </div>
        );
      }
      return acc;
    }, []);
  };

  const renderCardFields = () => {
    if (!memberDetails) {
      return (
        <IonLabel className="mn-text">No member details available</IonLabel>
      );
    }

    const formatValue = (value: string | number | null | undefined): string => {
      if (value === null || value === undefined) return "";
      return String(value);
    };

    if (isMobile) {
      return CARD_FIELDS.map((field, index) => (
        <MNKeyValuePair
          key={index}
          className="row-item mn-flex"
          keyText={field.keyText}
          value={formatValue(memberDetails[field.field])}
          useCustomStyle={true}
        />
      ));
    }

    return CARD_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (index % 2 === 0) {
        const nextField = CARD_FIELDS[index + 1];
        acc.push(
          <div key={`row-${index}`} className="mn-flex row between">
            <MNKeyValuePair
              className="custom-item mn-flex"
              keyText={field.keyText}
              value={formatValue(memberDetails[field.field])}
              useCustomStyle={true}
            />
            {nextField && (
              <MNKeyValuePair
                className="custom-item mn-flex"
                keyText={nextField.keyText}
                value={formatValue(memberDetails[nextField.field])}
                useCustomStyle={true}
              />
            )}
          </div>
        );
      }
      return acc;
    }, []);
  };

  const handleNext = () => {
    if (!memberDetails) return;
    setConfirmDetailsInfo(memberDetails);

    setCurrentStep(currentStep + 1);
  };

  useEffect(() => {
    console.log("confirmDetailsInfo--", confirmDetailsInfo);
  }, [confirmDetailsInfo]);

  return (
    <div
      className={`confirm-loa-details-container mn-flex column gap-32 ${breakpoint}`}
    >
      <div className="confirm-details-form-title-desc dark">
        <IonLabel className="confirm-details-form-title mn-font-lg bold">
          {" "}
          Confirm Member Information{" "}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please make sure that all information are correct{" "}
        </IonLabel>
      </div>

      <div className="mn-flex gap-16 column">
        <div className="requestor-container">
          <div className="requestor-container-title-section">
            <IonLabel className="requestor-container-title">Requestor</IonLabel>
          </div>
          <div className="requestor-content">
            <MNKeyValuePair
              className="custom-item"
              keyText={"Principal Account"}
              value={
                requestorInfo?.accountType === "Principal"
                  ? requestorInfo?.name || ""
                  : "Irapohl S. Cruz Jr. (Dependent's)"
              }
              useCustomStyle={true}
            />
          </div>
        </div>
        <MNAccordionWrapper
          title="Member Information"
          defaultOpen={true}
          updateSwiperHeight={updateSwiperHeight}
        >
          {!isMobile && (
            <div className="mn-text no-weight-16 requesting-padding bold">
              Requesting For
            </div>
          )}
          <div className="mn-flex gap-16 column">{renderMemberFields()}</div>
        </MNAccordionWrapper>

        <MNAccordionWrapper
          title="Card Information"
          defaultOpen={true}
          updateSwiperHeight={updateSwiperHeight}
        >
          <div className="mn-flex gap-16 column">{renderCardFields()}</div>
        </MNAccordionWrapper>
      </div>

      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          className={!isMobile ? "desktop-continue-button" : ""}
          onClick={() => {
            handleNext();
          }}
        >
          <IonLabel className="next-text">Next</IonLabel>
        </MNButton>
        <MNButton
          fill="outline"
          size="medium"
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          onClick={() => {
            isDependentAccount
              ? goTo(ROUTES_URL.home.index)
              : setCurrentStep(currentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ConfirmDetails;

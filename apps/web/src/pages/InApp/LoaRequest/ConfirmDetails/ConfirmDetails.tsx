import { IonLabel } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./ConfirmDetails.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { dummyMemberDetails, iLoaMemberDetails, MEMBER_FIELDS } from "../dummy";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useEffect } from "react";

const ConfirmDetails = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const { confirmDetailsInfo, setConfirmDetailsInfo } =
    useLoaRequestInfoStore();
  const memberDetails: iLoaMemberDetails = dummyMemberDetails[0];
  const breakpoint = useBreakpoint();

  const renderFields = () => {
    let currentIndex = 0;

    const formatValue = (value: string | number | null | undefined): string => {
      if (value === null || value === undefined) return "";
      return String(value);
    };

    return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (field.group === "special" && currentIndex === 2) {
        acc.push(
          <div key="special-row" className="mn-flex gap-8 confirm-identity-row">
            <MNKeyValuePair
              className="row-item mn-flex gap-8"
              keyText={MEMBER_FIELDS[index].keyText}
              value={formatValue(memberDetails[MEMBER_FIELDS[index].field])}
              useCustomStyle={true}
            />
            <MNKeyValuePair
              className="row-item mn-flex gap-8"
              keyText={MEMBER_FIELDS[index + 1].keyText}
              value={formatValue(memberDetails.suffix)}
              useCustomStyle={true}
            />
          </div>
        );
        currentIndex += 2;
      } else if (!field.group) {
        acc.push(
          <MNKeyValuePair
            key={index}
            className="row-item mn-flex gap-8"
            keyText={field.keyText}
            value={formatValue(memberDetails[field.field])}
            useCustomStyle={true}
          />
        );
        currentIndex++;
      }
      return acc;
    }, []);
  };

  const handleNext = () => {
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
          Confirm member details{" "}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please make sure that all details are correct{" "}
        </IonLabel>
      </div>

      <div className="mn-flex gap-16 column">{renderFields()}</div>

      <div className="mn-flex column gap-12">
        <MNButton
          size="medium"
          color="primary"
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

export default ConfirmDetails;

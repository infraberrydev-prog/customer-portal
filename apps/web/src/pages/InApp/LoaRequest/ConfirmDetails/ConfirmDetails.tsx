import { IonLabel } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./ConfirmDetails.scss";
import { MNButton } from "components/MNButton/MNButton";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useEffect } from "react";
import { dummyMemberDetails, iLoaMemberDetails, MEMBER_FIELDS } from "../dummy";

const ConfirmDetails = () => {
  const { currentStep, setCurrentStep, setTotalSteps } =
    useMNProgressStepperStore();
  const memberDetails: iLoaMemberDetails = dummyMemberDetails[0];
  useEffect(() => {
    setCurrentStep(0);
    setTotalSteps(4);
  }, []);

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
              className="row-item"
              keyText={MEMBER_FIELDS[index].keyText}
              value={formatValue(memberDetails[MEMBER_FIELDS[index].field])}
            />
            <MNKeyValuePair
              className="row-item"
              keyText={MEMBER_FIELDS[index + 1].keyText}
              value={formatValue(memberDetails.suffix)}
            />
          </div>
        );
        currentIndex += 2;
      } else if (!field.group) {
        acc.push(
          <MNKeyValuePair
            key={index}
            className="row-item"
            keyText={field.keyText}
            value={formatValue(memberDetails[field.field])}
          />
        );
        currentIndex++;
      }
      return acc;
    }, []);
  };

  return (
    <div className="confirm-details-container">
      <MNProgressStepper />
      <div className="confirm-details-form-title-desc dark">
        <IonLabel className="confirm-details-form-title mn-font-lg bold">
          {" "}
          Confirm member details{" "}
        </IonLabel>
        <IonLabel className="mn-text desc">
          {" "}
          Please make sure that all details are correct{" "}
        </IonLabel>
      </div>

      <div className="mn-flex gap-8 column">{renderFields()}</div>

      <div className="mn-flex column gap-12">
        <MNButton
          className="button-next"
          fill="outline"
          color="primary"
          onClick={() => {
            setCurrentStep(currentStep + 1);
          }}
        >
          <IonLabel className="next-text">Next</IonLabel>
        </MNButton>
        <MNButton
          className="button-previous"
          fill="outline"
          color="primary"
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

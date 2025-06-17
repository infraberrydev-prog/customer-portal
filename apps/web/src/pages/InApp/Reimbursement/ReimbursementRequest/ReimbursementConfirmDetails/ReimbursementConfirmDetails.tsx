import "./ReimbursementConfirmDetails.scss";
import { useEffect } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { dummyMemberDetails, iReimbursementMemberDetails } from "../dummy";
import {
  StepComponentProps,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MemberInfo from "../ReimbursementRequestSummary/MemberInfo/MemberInfo";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const ReimbursementConfirmDetails = ({
  updateSwiperHeight,
}: StepComponentProps) => {
  const { isDependentAccount } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const {
    reimbursementRequestor,
    reimbursementConfirmDetailsInfo,
    setReimbursementConfirmDetailsInfo /*setReimbursementBankDetailsInfo*/,
  } = useReimbursementRequestInfoStore();
  const memberDetails: iReimbursementMemberDetails | undefined =
    isDependentAccount
      ? dummyMemberDetails[2] // Directly get dependent data
      : reimbursementRequestor?.externalId !== undefined
      ? dummyMemberDetails[Number(reimbursementRequestor.externalId)]
      : undefined;
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  const handleNext = () => {
    if (!memberDetails) return;
    setReimbursementConfirmDetailsInfo(memberDetails);
    // NOTE: uncomment for testing view bank details
    // setReimbursementBankDetailsInfo({
    //   bankName: {
    //     key: "bm",
    //     label: "Banko Munisipyo",
    //     value: 2,
    //   },
    //   accountNumber: "0123456789",
    //   accountName: "Juan Cruz",
    //   chkTerms: true,
    // })
    setCurrentStep(currentStep + 1);
  };

  useEffect(() => {
    console.log("confirmDetailsInfo--", reimbursementConfirmDetailsInfo);
  }, [reimbursementConfirmDetailsInfo]);

  return (
    <div
      className={`confirm-reimbursement-details-container mn-flex column gap-32 ${breakpoint}`}
    >
      <div className="confirm-details-form-title-desc dark">
        <IonLabel className="confirm-details-form-title mn-font-lg bold">
          {" "}
          Confirm Member Information{" "}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please make sure that all information is correct{" "}
        </IonLabel>
      </div>
      <div className="mn-flex column gap-16">
        {/* {reimbursementRequestor && ( */}
        <div className="requestor">
          <div className="requestor-title"> Requestor </div>
          <div className="mn-flex column requestor-content">
            <IonLabel className="mn-text">
              {isDependentAccount
                ? "Dependent"
                : reimbursementRequestor?.accountType}
            </IonLabel>
            <IonLabel className="mn-text no-weight requestor-name">
              {isDependentAccount
                ? "Dependent Placeholder"
                : reimbursementRequestor?.name}
            </IonLabel>
          </div>
        </div>
        {/* )} */}

        <div className="mn-flex accordion member-info">
          <MNAccordionWrapper
            title="Member Information"
            defaultOpen={true}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-16">
              <b>Requesting For</b>
              {memberDetails && (
                <MemberInfo memberDetails={memberDetails} type={"member"} />
              )}
            </div>
          </MNAccordionWrapper>
        </div>

        <div className="mn-flex accordion card-info">
          <MNAccordionWrapper
            title="Card Information"
            defaultOpen={true}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-16">
              {memberDetails && (
                <MemberInfo memberDetails={memberDetails} type={"card"} />
              )}
            </div>
          </MNAccordionWrapper>
        </div>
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
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          fill="outline"
          size="medium"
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

export default ReimbursementConfirmDetails;

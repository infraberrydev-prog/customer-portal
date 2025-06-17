import "./ReimbursementConfirmDetails.scss";
import { useEffect } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
// import { dummyMemberDetails, iReimbursementMemberDetails } from "../dummy";
import {
  StepComponentProps,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MemberInfo from "../ReimbursementRequestSummary/MemberInfo/MemberInfo";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { getBankDetailsByExternalId } from "services/loa-reimbursement/reimbursementRequest";
import { isEmpty } from "lodash";

const ReimbursementConfirmDetails = ({
  updateSwiperHeight,
}: StepComponentProps) => {
  const { isDependentAccount, authUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const {
    reimbursementRequestor,
    reimbursementConfirmDetailsInfo,
    reimbursementBankDetailsInfo,
    setReimbursementBankDetailsInfo,
  } = useReimbursementRequestInfoStore();

  // const memberDetails: iReimbursementMemberDetails | undefined =
  //   isDependentAccount
  //     ? dummyMemberDetails[2] // Directly get dependent data
  //     : reimbursementRequestor?.externalId !== undefined
  //     ? dummyMemberDetails[Number(reimbursementRequestor.externalId)]
  //     : undefined;
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  const handleNext = async () => {
    try {
      if (authUser?.profile.id) {
        const bankDetails = await getBankDetailsByExternalId(
          authUser?.profile.id
        );
        if (!isEmpty(bankDetails)) {
          const transformedBankDetails = {
            bankName: {
              label: bankDetails.bankName,
              value: bankDetails.bankName,
            },
            accountHolder: bankDetails.accountHolder,
            accountNumber: bankDetails.accountNumber,
          };
          setReimbursementBankDetailsInfo(transformedBankDetails);
        }

        console.log("Bank Details:", bankDetails);
      }
    } catch (error) {
      console.error("Error fetching bank details:", error);
    }
    setCurrentStep(currentStep + 1);
  };

  useEffect(() => {
    console.log("confirmDetailsInfo--", reimbursementConfirmDetailsInfo);
  }, [reimbursementConfirmDetailsInfo]);

  useEffect(() => {
    console.log(reimbursementBankDetailsInfo, "reimbursementbankdetailsinfo");
  }),
    [reimbursementBankDetailsInfo];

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
      {reimbursementConfirmDetailsInfo && (
        <div className="mn-flex column gap-16">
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

          <div className="mn-flex accordion member-info">
            <MNAccordionWrapper
              title="Member Information"
              defaultOpen={false}
              updateSwiperHeight={updateSwiperHeight}
            >
              <div className="mn-flex column gap-16">
                <b>Requesting For</b>
                <MemberInfo type={"member"} />
              </div>
            </MNAccordionWrapper>
          </div>

          <div className="mn-flex accordion card-info">
            <MNAccordionWrapper
              title="Card Information"
              defaultOpen={false}
              updateSwiperHeight={updateSwiperHeight}
            >
              <div className="mn-flex column gap-16">
                <MemberInfo type={"card"} />
              </div>
            </MNAccordionWrapper>
          </div>
        </div>
      )}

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

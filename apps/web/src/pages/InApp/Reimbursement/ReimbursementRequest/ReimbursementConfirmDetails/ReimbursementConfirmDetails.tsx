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
import { getPayorInfo } from "services/payors";
// import { queryClient } from "routes/RouterQuery";
// import { AxiosError } from "axios";
// import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useQuery } from "@tanstack/react-query";

const ReimbursementConfirmDetails = ({
  updateSwiperHeight,
}: StepComponentProps) => {
  const { isDependentAccount, authUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { 
    currentStep, 
    setCurrentStep, 
    displayCurrentStep, 
    setDisplayCurrentStep,
  } = useMNProgressStepperStore();
  const {
    reimbursementConfirmDetailsInfo,
    setReimbursementBankDetails,
    selectedExternalId,
    setReimbursementConfirmDetailsInfo,
  } = useReimbursementRequestInfoStore();

  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  const { data: payorInfoDetails } = useQuery({
    queryKey: ["GET_PAYOR_PROFILE_DETAILS", authUser?.profile?.id, selectedExternalId],
    queryFn: async () => {
      const id = isDependentAccount ? authUser?.profile?.id : selectedExternalId;
      if (id) {
        const resp = await getPayorInfo({
          requestorExternalId: authUser?.profile?.id || "",
          memberExternalId: id || "",
        });
      return resp.data;
      }
    return null;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const handleNext = async () => {
    try {
      if (authUser?.profile.id) {
        const bankDetails = await getBankDetailsByExternalId(
          authUser?.profile.id
        );
        if (!isEmpty(bankDetails)) {
          setReimbursementBankDetails(bankDetails.data);
        }
      }
    } catch (error) {
      console.error("Error fetching bank details:", error);
    }
    setCurrentStep(currentStep + 1);
    setDisplayCurrentStep(displayCurrentStep + 1);
  };

  // useEffect(() => {
  //   console.log("confirmDetailsInfo--", reimbursementConfirmDetailsInfo);
  // }, [reimbursementConfirmDetailsInfo]);

  // const handleGetPayorInfo = async () => {
  //   try {
  //     const externalId = isDependentAccount
  //       ? authUser?.profile?.id
  //       : selectedExternalId;
  //     if (externalId) {
  //       const response = await getPayorInfo({
  //         // externalId: authUser.profile.id,
  //         externalId: externalId,
  //       });
  //       if (response && response.success) {
  //         queryClient.invalidateQueries({
  //           queryKey: ["GET_PAYOR_PROFILE_DETAILS"],
  //         });
  //         setReimbursementConfirmDetailsInfo(response.data);
  //       }
  //     }
  //   } catch (error) {
  //     console.log("Error Confirm Data -- ", error);
  //     const errorMsg = getApiErrorMsg(error as AxiosError);
  //     showToast("error", {
  //       message: errorMsg.toString(),
  //     });
  //   }
  // };

  useEffect(() => {
    if (currentStep === 1 && payorInfoDetails && !isEmpty(payorInfoDetails)) {
      setReimbursementConfirmDetailsInfo(payorInfoDetails);
    }
  }, [currentStep, payorInfoDetails]);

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
                {isDependentAccount ? "Dependent" : "Principal Account"}
              </IonLabel>
              <IonLabel className="mn-text no-weight requestor-name">
                {isDependentAccount
                  ? reimbursementConfirmDetailsInfo.requestor.name
                  : authUser?.account.name}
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
              : setCurrentStep(currentStep - 1), 
                setDisplayCurrentStep(displayCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ReimbursementConfirmDetails;

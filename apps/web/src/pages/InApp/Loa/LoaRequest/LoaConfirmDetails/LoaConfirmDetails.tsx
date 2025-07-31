import "./LoaConfirmDetails.scss";
import { useEffect } from "react";
import { IonLabel, IonSpinner } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
// import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
// import ROUTES_URL from "routes/constants/routes";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { getPayorInfo } from "services/payors";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MemberInfo from "../LoaRequestSummary/LoaMemberInfo/MemberInfo";
import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";
import { formatToTitleCase } from "utils/lib/common";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

interface ConfirmDetailsProps {
  updateSwiperHeight?: () => void;
}

const LoaConfirmDetails = ({ updateSwiperHeight }: ConfirmDetailsProps) => {
  const { authUser, isDependentAccount, accountCode } = useAuthStore();
  // const { goTo } = useNavigateAnimation();
  const {
    selectedExternalId,
    confirmDetailsInfo,
    setConfirmDetailsInfo,
    loaCurrentStep,
    setLoaCurrentStep,
  } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  const { 
    isError,
    error,
    isLoading,
    data: payorInfoDetails,
  } = useQuery({
    queryKey: [
      "GET_PAYOR_PROFILE_DETAILS",
      authUser?.profile?.id,
      selectedExternalId,
      accountCode,
    ],
    queryFn: async () => {
      const id = isDependentAccount
        ? authUser?.profile?.id
        : selectedExternalId;
      if (id) {
        const resp = await getPayorInfo({
          requestorExternalId: authUser?.profile?.id || "",
          memberExternalId: id || "",
          accountCode: accountCode || "",
        });
        return resp.data;
      }
      return null;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useMNDisplayError({
    isError,
    error,
  });

  useEffect(() => {
    if (
      loaCurrentStep === 1 &&
      payorInfoDetails &&
      !isEmpty(payorInfoDetails)
    ) {
      setConfirmDetailsInfo(payorInfoDetails);
    }
  }, [loaCurrentStep, payorInfoDetails]);

  const handleNext = () => {
    setLoaCurrentStep(loaCurrentStep + 1);
  };

  useEffect(() => {
    if (updateSwiperHeight && confirmDetailsInfo) {
      setTimeout(() => {
        updateSwiperHeight();
      }, 0);
    }
  }, [confirmDetailsInfo]);

  return (
    <div className={`confirm-loa-details-container mn-flex column gap-32 ${breakpoint}`}>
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
      {isLoading ? (
        <div className="di-loading-spinner">
          <IonSpinner color="primary" />
        </div>
      ) : (
        confirmDetailsInfo && (
          <div className="mn-flex column gap-16">
            <div className="requestor">
              <div className="requestor-title"> Requestor </div>
              <div className="mn-flex column requestor-content">
                <IonLabel className="mn-text">
                  {isDependentAccount ? "Dependent Account" : "Principal Account"}
                </IonLabel>
                <IonLabel className="mn-text no-weight requestor-name">
                  {formatToTitleCase(confirmDetailsInfo.requestor.name)}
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
        )
      )}
      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          className={!isMobile ? "desktop-continue-button" : ""}
          disabled={isLoading}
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
            setLoaCurrentStep(loaCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default LoaConfirmDetails;

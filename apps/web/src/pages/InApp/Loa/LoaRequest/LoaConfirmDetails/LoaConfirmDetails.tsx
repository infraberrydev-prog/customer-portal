import "./LoaConfirmDetails.scss";
import { useEffect } from "react";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { getPayorInfo } from "services/payors";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import ROUTES_URL from "routes/constants/routes";
import MemberInfo from "../LoaRequestSummary/LoaMemberInfo/MemberInfo";
import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";

interface ConfirmDetailsProps {
  updateSwiperHeight?: () => void;
}

const LoaConfirmDetails = ({ updateSwiperHeight }: ConfirmDetailsProps) => {
  const { authUser, isDependentAccount } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const {
    selectedExternalId,
    confirmDetailsInfo,
    setConfirmDetailsInfo,
    loaCurrentStep,
    setLoaCurrentStep,
  } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  // const memberDetails: iLoaMemberDetails | undefined = isDependentAccount
  //   ? dummyMemberDetails[3] // Directly get dependent data
  //   : loaRequestor?.externalId !== undefined
  //   ? dummyMemberDetails[Number(loaRequestor.externalId)]
  //   : undefined;
  // -1 is implemented for array indexing, POC workaround will fix when integration
  const isMobile = breakpoint !== "laptop";

  const { data: payorInfoDetails } = useQuery({
    queryKey: [
      "GET_PAYOR_PROFILE_DETAILS",
      authUser?.profile?.id,
      selectedExternalId,
    ],
    queryFn: async () => {
      const id = isDependentAccount
        ? authUser?.profile?.id
        : selectedExternalId;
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

  useEffect(() => {
    if (
      loaCurrentStep === 1 &&
      payorInfoDetails &&
      !isEmpty(payorInfoDetails)
    ) {
      setConfirmDetailsInfo(payorInfoDetails);
    }
  }, [loaCurrentStep, payorInfoDetails]);

  // const renderMemberFields = () => {
  //   if (!memberDetails) {
  //     return (
  //       <IonLabel className="mn-text">No member details available</IonLabel>
  //     );
  //   }

  const handleNext = () => {
    setLoaCurrentStep(loaCurrentStep + 1);
  };

  useEffect(() => {
    console.log("confirmDetailsInfo--", confirmDetailsInfo);
  }, [confirmDetailsInfo]);

  useEffect(() => {
    if (updateSwiperHeight && confirmDetailsInfo) {
      setTimeout(() => {
        updateSwiperHeight();
      }, 0);
    }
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
      {confirmDetailsInfo && (
        <div className="mn-flex column gap-16">
          <div className="requestor">
            <div className="requestor-title"> Requestor </div>
            <div className="mn-flex column requestor-content">
              <IonLabel className="mn-text">
                {isDependentAccount ? "Dependent Account" : "Principal Account"}
              </IonLabel>
              <IonLabel className="mn-text no-weight requestor-name">
                {confirmDetailsInfo.requestor.name}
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
          fill="outline"
          size="medium"
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          onClick={() => {
            isDependentAccount
              ? goTo(ROUTES_URL.home.index)
              : setLoaCurrentStep(loaCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default LoaConfirmDetails;

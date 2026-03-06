import "./ReimbursementRequest.scss";
import { useEffect, useMemo, useRef, useState } from "react";
import { IonLabel, IonIcon } from "@ionic/react";
import { arrowBack } from "ionicons/icons";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useBreakpoint } from "utils/global";
import { useReimbursementRequestInfoStore } from "./useReimbursmentRequestInfoStore";
import { useMNDialogStore } from "components/MNDialog/store";
import { getPlansUnderWindowPeriod } from "utils/lib/planUtils";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import ReimbursementHome from "./ReimbursementHome/ReimbursementHome";
import ReimbursementConfirmDetails from "./ReimbursementConfirmDetails/ReimbursementConfirmDetails";
import ReimbursementConfirmBank from "./ReimbursementConfirmBank/ReimbursementConfirmBank";
import ReimbursementRequestType from "./ReimbursementRequestType/ReimbursementRequestType";
import ReimbursementUpload from "./ReimbursementUpload/ReimbursementUpload";
import ReimbursementRequestSummary from "./ReimbursementRequestSummary/ReimbursementRequestSummary";
import ReimbursementRequestSent from "./ReimbursementRequestSent/ReimbursementRequestSent";
import ReimbursementCancelRequestDialog from "./ReimbursementCancelRequestDialog/ReimbursementCancelRequestDialog";
import MNWindowPeriodBanner from "components/MNWindowPeriodBanner/MNWindowPeriodBanner";
import MNMemberPlanStatusBanner from "components/MNMemberPlanStatusBanner/MNMemberPlanStatusBanner";
import ROUTES_URL from "routes/constants/routes";

const ReimbursementRequest = () => {
  const { showDialog } = useMNDialogStore();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  const {
    reimbursementSteps,
    reimbursementRequestor,
    setReimbursementSteps,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
    reimbursementTotalSteps,
    setReimbursementTotalSteps,
    cleanUpStoreReimbursement,
  } = useReimbursementRequestInfoStore();
  const defaultSteps = [
    ReimbursementHome,
    ReimbursementConfirmDetails,
    ReimbursementConfirmBank,
    ReimbursementRequestType,
    ReimbursementUpload,
    ReimbursementRequestSummary,
    ReimbursementRequestSent,
  ];
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    if (swiperInstance && reimbursementCurrentStep >= 0) {
      swiperInstance.slideTo(reimbursementCurrentStep);
    }
  }, [reimbursementCurrentStep, swiperInstance]);

  // Function to update swiper height
  const updateSwiperHeight = () => {
    if (
      swiperInstance &&
      swiperInstance.params &&
      typeof swiperInstance.updateAutoHeight === "function"
    ) {
      swiperInstance.updateAutoHeight();
    }
  };

  useEffect(() => {
    if (reimbursementSteps.length === 0) {
      setReimbursementSteps(defaultSteps);
      setReimbursementTotalSteps(5);
      setReimbursementCurrentStep(0);
    }
  }, [defaultSteps, reimbursementSteps]);

  useEffect(() => {  
    return () => {
      if (window.location.pathname !== ROUTES_URL.reimbursement.request) {
        cleanUpStoreReimbursement();
      }
    };
  }, []);

  useEffect(() => {
    setRequestSent(
      reimbursementCurrentStep > reimbursementTotalSteps ? true : false
    );
  }, [reimbursementCurrentStep, reimbursementTotalSteps]);

  const swiperSlides = useMemo(() => {
    return reimbursementSteps.map((StepComponent, stepIndex) => (
      <SwiperSlide key={stepIndex}>
        <StepComponent updateSwiperHeight={updateSwiperHeight} />
      </SwiperSlide>
    ));
  }, [reimbursementSteps, updateSwiperHeight]);

  let windowPeriodBanner = null;
  if (reimbursementCurrentStep === 3 && reimbursementRequestor) {
    const { plansUnderWindowPeriod } = getPlansUnderWindowPeriod([
      {
        ...reimbursementRequestor.plan,
        policyNo: reimbursementRequestor.policyNo,
        status: reimbursementRequestor.policyStatus,
      },
    ]);
    windowPeriodBanner = (
      <MNWindowPeriodBanner
        className="ion-margin-top"
        plans={plansUnderWindowPeriod}
      />
    );
  }

  return (
    <MNPageNavAnimation>
      <div className={`mm-reimbursement-page ${breakpoint}`}>
        {reimbursementCurrentStep <= reimbursementTotalSteps && (
          <IonLabel
            className="mm-reimbursement-back-btn"
            onClick={() => {
              showDialog({
                dialogComponent: <ReimbursementCancelRequestDialog />,
                hideCloseBtn: true,
              });
            }}
          >
            <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
            Back
          </IonLabel>
        )}
        {windowPeriodBanner}
        {reimbursementCurrentStep === 0 && (
          <MNMemberPlanStatusBanner
            className={windowPeriodBanner ? "" : "ion-margin-top"}
          />
        )}
        <div className="mm-reimbursement-container">
          <div className={`mm-reimbursement-container-swiper 
            ${requestSent ? "request-sent" : ""} ${breakpoint}`}
          >
            {reimbursementCurrentStep != 0 &&
              reimbursementCurrentStep <= reimbursementTotalSteps && (
                <div className="mm-progress-stepper-wrapper">
                  <MNProgressStepper
                    displayCurrentStep={reimbursementCurrentStep}
                    displayTotalSteps={reimbursementTotalSteps}
                  />
                </div>
              )}
            <Swiper
              className="swiper-setup-profile"
              ref={swiper}
              noSwiping={true}
              allowTouchMove={false}
              slidesPerView={1}
              initialSlide={0}
              autoHeight={true}
              onSwiper={(instance) => setSwiperInstance(instance)}
              onSlideChange={() => {
                document
                  .querySelector(".mm-reimbursement-container")
                  ?.scrollIntoView({
                    behavior: "auto",
                    block: "start",
                  });
              }}
            >
              {swiperSlides}
            </Swiper>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ReimbursementRequest;

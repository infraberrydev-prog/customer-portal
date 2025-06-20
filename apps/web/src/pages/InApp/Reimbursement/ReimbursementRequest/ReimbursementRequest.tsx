import "./ReimbursementRequest.scss";
import { useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useBreakpoint } from "utils/global";
import { useReimbursementRequestInfoStore } from "./useReimbursmentRequestInfoStore";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import ReimbursementHome from "./ReimbursementHome/ReimbursementHome";
import ReimbursementConfirmDetails from "./ReimbursementConfirmDetails/ReimbursementConfirmDetails";
import ReimbursementConfirmBank from "./ReimbursementConfirmBank/ReimbursementConfirmBank";
import ReimbursementRequestType from "./ReimbursementRequestType/ReimbursementRequestType";
import ReimbursementUpload from "./ReimbursementUpload/ReimbursementUpload";
import ReimbursementRequestSummary from "./ReimbursementRequestSummary/ReimbursementRequestSummary";
import ReimbursementRequestSent from "./ReimbursementRequestSent/ReimbursementRequestSent";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import CancelRequestDialog from "./CancelRequestDialog/CancelRequestDialog";
import { IonLabel, IonIcon } from "@ionic/react";
import { arrowBack } from "ionicons/icons";

const ReimbursementRequest = () => {
  const { isDependentAccount } = useAuthStore();
  const { showDialog } = useMNDialogStore();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  const {
    currentStep,
    setCurrentStep,
    totalSteps,
    displayCurrentStep,
    setDisplayCurrentStep,
    displayTotalSteps,
  } = useMNProgressStepperStore();
  const {
    reimbursementSteps,
    setReimbursementSteps,
    cleanUpStore,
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
    if (swiperInstance && currentStep >= 0) {
      swiperInstance.slideTo(currentStep);
    }
  }, [currentStep, swiperInstance]);

  useEffect(() => {
    return () => {
      setCurrentStep(0);
      setDisplayCurrentStep(1);
      cleanUpStore();
    };
  }, []);

  // Function to update swiper height
  const updateSwiperHeight = () => {
    if (swiperInstance && 
        swiperInstance.params &&
        typeof swiperInstance.updateAutoHeight === "function"
    ) {
      swiperInstance.updateAutoHeight();
    }
  };

  useEffect(() => {
    if (reimbursementSteps.length === 0) {
      setReimbursementSteps(defaultSteps);
      if (isDependentAccount) {
        setCurrentStep(1);
        setDisplayCurrentStep(1);
      }
    }
    if (currentStep > totalSteps) {
      setRequestSent(true);
    } else {
      setRequestSent(false);
    }
  }, [defaultSteps, reimbursementSteps]);

  const swiperSlides = useMemo(() => {
    return reimbursementSteps.map((StepComponent, stepIndex) => (
      <SwiperSlide key={stepIndex}>
        <StepComponent updateSwiperHeight={updateSwiperHeight} />
      </SwiperSlide>
    ));
  }, [reimbursementSteps, updateSwiperHeight]);

  return (
    <MNPageNavAnimation>
      <div className={`mm-reimbursement-page ${breakpoint}`}>
        {((isDependentAccount && currentStep <= totalSteps) ||
          (currentStep != 0 && currentStep <= totalSteps)) && (
          <IonLabel
            className="mm-reimbursement-back-btn"
            onClick={() => {
              showDialog({
                dialogComponent: <CancelRequestDialog />,
                hideCloseBtn: true,
              });
            }}
          >
            <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
            Back
          </IonLabel>
        )}        
        <div className="mm-reimbursement-container">
          <div
            className={
              `mm-reimbursement-container-swiper 
              ${requestSent ? "request-sent" : ""} ${breakpoint}`}
          >
            {((isDependentAccount && currentStep <= totalSteps) ||
              (currentStep != 0 && currentStep <= totalSteps)) &&
              displayCurrentStep <= displayTotalSteps && (
                <div className="mm-progress-stepper-wrapper">
                  <MNProgressStepper />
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
                document.querySelector('.mm-reimbursement-container')?.scrollIntoView({
                  behavior: 'auto',
                  block: 'start',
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

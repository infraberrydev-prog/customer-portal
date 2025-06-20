import "./LoaRequest.scss";
import { useEffect, useMemo, useRef, useState } from "react";
import { useBreakpoint } from "utils/global";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { IonLabel, IonIcon } from "@ionic/react";
import { arrowBack } from "ionicons/icons";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useLoaRequestInfoStore } from "./useLoaRequestInfoStore";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import LoaHome from "./LoaHome/LoaHome";
import ConfirmDetails from "./ConfirmDetails/ConfirmDetails";
import LoaRequestType from "./LoaRequestType/LoaRequestType";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import CancelRequestDialog from "./CancelRequestDialog/CancelRequestDialog";


const LoaRequest = () => {
  const breakpoint = useBreakpoint();
  const { isDependentAccount } = useAuthStore();
  const { showDialog } = useMNDialogStore();
  const swiper = useRef<SwiperRef>(null);
  const { 
    currentStep, 
    setCurrentStep, 
    totalSteps, 
    setTotalSteps,
    displayCurrentStep,
    setDisplayCurrentStep,
    displayTotalSteps,
    setDisplayTotalSteps,
  } = useMNProgressStepperStore();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const { 
    loaSteps, 
    setLoaSteps,
    cleanUpStore 
  } = useLoaRequestInfoStore();
  const defaultSteps = [LoaHome, ConfirmDetails, LoaRequestType];
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    if (swiperInstance && currentStep >= 0) {
      swiperInstance.slideTo(currentStep);
    }
  }, [currentStep, swiperInstance]);

  useEffect(() => {
    return () => {
      setCurrentStep(0);
      setDisplayCurrentStep(-2);
      cleanUpStore();
    };
  }, []);

  // Function to update swiper height
  const updateSwiperHeight = () => {
    if (swiperInstance) {
      swiperInstance.updateAutoHeight();
    }
  };

  useEffect(() => {
    if (loaSteps.length === 0) {
      setLoaSteps(defaultSteps);
      if (isDependentAccount) {
        setCurrentStep(1);
        setTotalSteps(4);
        setDisplayCurrentStep(-1);
        setDisplayTotalSteps(2);
      } else {
        setCurrentStep(0);
        setTotalSteps(5);
        setDisplayCurrentStep(-2);
        setDisplayTotalSteps(3);
      }
    }
    if (currentStep > totalSteps) {
      setRequestSent(true);
    } else {
      setRequestSent(false);
    }
  }, [defaultSteps, loaSteps]);

  const swiperSlides = useMemo(() => {
    return loaSteps.map((StepComponent, stepIndex) => (
      <SwiperSlide key={stepIndex}>
        <StepComponent updateSwiperHeight={updateSwiperHeight} />
      </SwiperSlide>
    ));
  }, [loaSteps, updateSwiperHeight]);

  return (
    <MNPageNavAnimation>
      <div className={`mm-loa-page ${breakpoint}`}>
        {((isDependentAccount&& currentStep <= totalSteps) ||
          (currentStep !== 0 && currentStep <= totalSteps)) && (
          <IonLabel
            className="mm-loa-back-btn"
            onClick={() => {
              showDialog({
                dialogComponent: (
                  <CancelRequestDialog />
                ),
                hideCloseBtn: true,
              });
            }}
          >
            <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
            Back 
          </IonLabel>
        )}
        <div className="mm-loa-container">
          <div className={
              `mm-loa-container-swiper
              ${requestSent ? "request-sent" : ""} ${breakpoint}`}
          >
            {((isDependentAccount&& currentStep <= totalSteps) ||
              (currentStep !== 0 && currentStep <= totalSteps)) && 
              (displayCurrentStep > 0 && displayCurrentStep <= displayTotalSteps) && (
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
                document.querySelector('.mm-loa-container')?.scrollIntoView({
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

export default LoaRequest;

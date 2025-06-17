import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import "./LoaRequest.scss";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import { useLoaRequestInfoStore } from "./useLoaRequestInfoStore";
import LoaHome from "./LoaHome/LoaHome";
import ConfirmDetails from "./ConfirmDetails/ConfirmDetails";
import LoaRequestType from "./LoaRequestType/LoaRequestType";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import CancelRequestDialog from "./CancelRequestDialog/CancelRequestDialog";
import { IonLabel, IonIcon } from "@ionic/react";
import { arrowBack } from "ionicons/icons";

const LoaRequest = () => {
  const breakpoint = useBreakpoint();
  const { isDependentAccount } = useAuthStore();
  const { showDialog } = useMNDialogStore();
  const swiper = useRef<SwiperRef>(null);
  const { currentStep, setCurrentStep, totalSteps, setTotalSteps } =
    useMNProgressStepperStore();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const { loaSteps, setLoaSteps, cleanUpStore } = useLoaRequestInfoStore();
  const defaultSteps = [LoaHome, ConfirmDetails, LoaRequestType];

  useEffect(() => {
    if (swiperInstance && currentStep >= 0) {
      swiperInstance.slideTo(currentStep);
    }
  }, [currentStep, swiperInstance]);


  useEffect(() => {
    return () => {
      setCurrentStep(0); //todo: add clean up
      cleanUpStore();
    };
  }, []);

  // useEffect(() => {
  //     setCurrentStep(0); //todo: add clean up
  //     cleanUpStore();

  // }, []);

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
      }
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
        <div className="mm-loa-container">
        <div className={`mm-loa-container-swiper ${breakpoint}`}>
            {((isDependentAccount&& currentStep <= totalSteps) ||
              (currentStep !== 0 && currentStep <= totalSteps)) && (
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
              // updateOnWindowResize={true}
              // observer={true}
              // observeParents={true}
              // observeSlideChildren={true}
              //observer doesnt work check updateSwiperHeight
              onSwiper={(instance) => setSwiperInstance(instance)}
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

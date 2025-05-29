import MNBackButton from "components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import "./LoaRequest.scss";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useEffect, useRef, useState } from "react";
import { STEP_COMPONENTS } from "./config";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";

const LoaRequest = () => {
  const breakpoint = useBreakpoint();
  const swiper = useRef<SwiperRef>(null);
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );

  useEffect(() => {
    if (swiperInstance && currentStep >= 0) {
      swiperInstance.slideTo(currentStep);
    }
  }, [currentStep, swiperInstance]);

  useEffect(() => {
    return () => {
      setCurrentStep(0);
    };
  }, []);

  return (
    <MNPageNavAnimation>
      <div className={`mm-loa-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="mm-loa-container">
          <div className="mm-loa-container-swiper">
            {currentStep > 0 && (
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
              updateOnWindowResize={true}
              observer={true}
              observeParents={true}
              onSwiper={(instance) => setSwiperInstance(instance)}
            >
              {Object.values(STEP_COMPONENTS).map(
                (StepComponent, stepIndex) => {
                  return (
                    <SwiperSlide key={stepIndex}>
                      <StepComponent />
                    </SwiperSlide>
                  );
                }
              )}
            </Swiper>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LoaRequest;

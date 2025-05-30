import MNBackButton from "components/MNBackButton/MNBackButton";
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

const LoaRequest = () => {
  const breakpoint = useBreakpoint();
  const swiper = useRef<SwiperRef>(null);
  const { currentStep, setCurrentStep, totalSteps } =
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

  // //useEffect to check for dom changes and update height like opening accordion and uploading items
  useEffect(() => {
    if (swiperInstance && swiper.current) {
      const observer = new MutationObserver(() => {
        // Check if swiper instance is still valid before updating
        if (swiperInstance.destroyed) {
          observer.disconnect();
          return;
        }

        try {
          swiperInstance.updateAutoHeight();
          swiperInstance.update();
        } catch (error) {
          console.warn("Error updating swiper:", error);
        }
      });

      const swiperElement = swiper.current.swiper?.el;
      if (swiperElement) {
        observer.observe(swiperElement, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["class", "style"],
        });
      }

      return () => {
        observer.disconnect();
      };
    }
  }, [swiperInstance]);

  useEffect(() => {
    if (loaSteps.length === 0) {
      setLoaSteps(defaultSteps);
    }
  }, [defaultSteps, loaSteps]);

  const swiperSlides = useMemo(() => {
    return loaSteps.map((StepComponent, stepIndex) => (
      <SwiperSlide key={stepIndex}>
        <StepComponent />
      </SwiperSlide>
    ));
  }, [loaSteps]);

  return (
    <MNPageNavAnimation>
      <div className={`mm-loa-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="mm-loa-container">
          <div className="mm-loa-container-swiper">
            {currentStep != 0 && currentStep <= totalSteps && (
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
              //observer doesnt work alternatively used useEffect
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

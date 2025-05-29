import MNBackButton from "components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import "./LoaRequest.scss";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useEffect, useRef, useState } from "react";
import { STEP_COMPONENTS, STEP_COMPONENTS_TEST } from "./config";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import { useLoaRequestInfoStore } from "./useLoaRequestInfoStore";

const LoaRequest = () => {
  const breakpoint = useBreakpoint();
  const swiper = useRef<SwiperRef>(null);
  const { currentStep, setCurrentStep, totalSteps } =
    useMNProgressStepperStore();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const { loaRequestType } = useLoaRequestInfoStore();

  useEffect(() => {
    if (swiperInstance && currentStep >= 0) {
      swiperInstance.slideTo(currentStep);
    }
  }, [currentStep, swiperInstance]);

  useEffect(() => {
    return () => {
      setCurrentStep(0); //todo: add clean up
    };
  }, []);

  //useEffect to check for dom changes and update height like opening accordion and uploading items
  // useEffect(() => {
  //   if (swiperInstance) {
  //     const observer = new MutationObserver(() => {
  //       swiperInstance.updateAutoHeight();
  //       swiperInstance.update();
  //     });

  //     const swiperElement = swiper.current?.swiper.el;
  //     if (swiperElement) {
  //       observer.observe(swiperElement, {
  //         childList: true,
  //         subtree: true,
  //         attributes: true,
  //         attributeFilter: ["class", "style"],
  //       });
  //     }

  //     return () => observer.disconnect();
  //   }
  // }, [swiperInstance]);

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

  const stepComponents =
    loaRequestType?.value === "op_lab" ? STEP_COMPONENTS_TEST : STEP_COMPONENTS;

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
              key={loaRequestType?.value || "default"}
              // updateOnWindowResize={true}
              // observer={true}
              // observeParents={true}
              // observeSlideChildren={true}
              // resizeObserver={true}
              //observer doesnt work alternatively used useEffect
              onSwiper={(instance) => setSwiperInstance(instance)}
            >
              {Object.values(stepComponents).map((StepComponent, stepIndex) => (
                <SwiperSlide key={stepIndex}>
                  <StepComponent />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LoaRequest;

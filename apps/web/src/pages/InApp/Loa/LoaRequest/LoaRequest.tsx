import "./LoaRequest.scss";
import { useEffect, useMemo, useRef, useState } from "react";
import { useBreakpoint } from "utils/global";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { IonLabel, IonIcon } from "@ionic/react";
import { arrowBack } from "ionicons/icons";
// import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import { useLoaRequestInfoStore } from "./useLoaRequestInfoStore";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import LoaHome from "./LoaHome/LoaHome";
import LoaConfirmDetails from "./LoaConfirmDetails/LoaConfirmDetails";
import LoaRequestType from "./LoaRequestType/LoaRequestType";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import LoaCancelRequestDialog from "./LoaCancelRequestDialog/LoaCancelRequestDialog";
import MNWindowPeriodBanner from "components/MNWindowPeriodBanner/MNWindowPeriodBanner";
import { useWindowPeriodByAuth } from "utils/hooks/useWindowPeriod";
import MNMemberPlanStatusBanner from "components/MNMemberPlanStatusBanner/MNMemberPlanStatusBanner";

const LoaRequest = () => {
  const breakpoint = useBreakpoint();
  // const { isDependentAccount } = useAuthStore();
  const { showDialog } = useMNDialogStore();
  const swiper = useRef<SwiperRef>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const {
    loaSteps,
    setLoaSteps,
    loaCurrentStep,
    setLoaCurrentStep,
    loaTotalSteps,
    setLoaTotalSteps,
    cleanUpStore,
  } = useLoaRequestInfoStore();
  const defaultSteps = [LoaHome, LoaConfirmDetails, LoaRequestType];
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    if (swiperInstance && loaCurrentStep >= 0) {
      swiperInstance.slideTo(loaCurrentStep);
    }
  }, [loaCurrentStep, swiperInstance]);

  useEffect(() => {
    return () => {
      setLoaCurrentStep(0);
      cleanUpStore();
    };
  }, []);

  // Function to update swiper height
  const updateSwiperHeight = () => {
    if (swiperInstance) {
      swiperInstance.updateAutoHeight();
    }
  };

  // useEffect(() => {
  //   if (loaSteps.length === 0) {
  //     setLoaSteps(defaultSteps);
  //     if (isDependentAccount) {
  //       setLoaCurrentStep(1);
  //       setLoaTotalSteps(3);
  //     } else {
  //       setLoaCurrentStep(0);
  //       setLoaTotalSteps(4);
  //     }
  //   }
  // }, [defaultSteps, loaSteps]); //single policy

  useEffect(() => {
    if (loaSteps.length === 0) {
      setLoaSteps(defaultSteps);

      setLoaCurrentStep(0);
      setLoaTotalSteps(4);
    }
  }, [defaultSteps, loaSteps]); //multiple policy

  useEffect(() => {
    setRequestSent(loaCurrentStep > loaTotalSteps ? true : false);
  }, [loaCurrentStep, loaTotalSteps]);

  // useEffect(() => {
  //   console.log("current: ", loaCurrentStep);
  //   console.log("total: ", loaTotalSteps);
  // }, [loaCurrentStep, loaTotalSteps]);

  const swiperSlides = useMemo(() => {
    return loaSteps.map((StepComponent, stepIndex) => (
      <SwiperSlide key={stepIndex}>
        <StepComponent updateSwiperHeight={updateSwiperHeight} />
      </SwiperSlide>
    ));
  }, [loaSteps, updateSwiperHeight]);

  const { plansUnderWindowPeriod } = useWindowPeriodByAuth();

  return (
    <MNPageNavAnimation>
      <div className={`mm-loa-page ${breakpoint}`}>
        {loaCurrentStep <= loaTotalSteps && (
          <IonLabel
            className="mm-loa-back-btn"
            onClick={() => {
              showDialog({
                dialogComponent: <LoaCancelRequestDialog />,
                hideCloseBtn: true,
              });
            }}
          >
            <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
            Back
          </IonLabel>
        )}
        {loaCurrentStep === 0 && (
          <>
            <MNWindowPeriodBanner
              className="ion-margin-top"
              plans={plansUnderWindowPeriod}
            />

            <MNMemberPlanStatusBanner
              className={plansUnderWindowPeriod.length ? "" : "ion-margin-top"}
            />
          </>
        )}
        <div className="mm-loa-container">
          <div
            className={`mm-loa-container-swiper
            ${requestSent ? "request-sent" : ""} ${breakpoint}`}
          >
            {loaCurrentStep - 2 > 0 && loaCurrentStep <= loaTotalSteps && (
              <div className="mm-progress-stepper-wrapper">
                <MNProgressStepper
                  displayCurrentStep={loaCurrentStep - 2}
                  displayTotalSteps={loaTotalSteps - 2}
                />
              </div>
            )}
            {/* )} */}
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
                document.querySelector(".mm-loa-container")?.scrollIntoView({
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

export default LoaRequest;

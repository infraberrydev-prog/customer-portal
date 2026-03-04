import "./CreateAccount.scss";
import { useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useBreakpoint } from "utils/global";
import { useMNLoaderStore } from "components/MNLoader/store";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { usePageStore } from "stores/global/page";
import { useScrollToTop } from "utils/hooks/useScrollToTop";
import { useUpdateActiveTab } from "utils/hooks/useSwiperHelpers";
import { RENDER_PAGE, STEP_HEADER } from "./config";
import { MNLoader } from "../../../components/MNLoader/MNLoader";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import CreateAccountSetup from "./CreateAccountSetup/CreateAccountSetup";
import ProfileSetupOverview from "./ProfileSetupOverview/ProfileSetupOverview";

const stepComponents = {
  [RENDER_PAGE.stepOne]: CreateAccountSetup,
  [RENDER_PAGE.stepTwo]: ProfileSetupOverview,
};
const stepKey = Object.keys(STEP_HEADER) as (keyof typeof STEP_HEADER)[];

const CreateAccount = () => {
  const breakpoint = useBreakpoint();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const swiper = useRef<SwiperRef>(null);
  const { currentSteps } = useMNStepperStore();
  const { contentRef } = usePageStore();

  useUpdateActiveTab(swiperInstance, currentSteps);
  useScrollToTop(contentRef, currentSteps, false, 500);

  const { 
    isMNLoading, 
    // setIsMNLoading 
  } = useMNLoaderStore();

//   useEffect(() => {
//     setIsMNLoading(loadingMemberProfile);
//   }, [loadingMemberProfile]);

  return (
    <MNPageNavAnimation>
      <div className={`public-profile-screen ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="pub-profile-setup-container">
          {!isMNLoading && (
            <div className="setup-profile-contents mn-card secondary">
              <>
                <Swiper
                  className="swiper-setup-profile"
                  ref={swiper}
                  noSwiping={true}
                  allowTouchMove={false}
                  slidesPerView={1}
                  initialSlide={RENDER_PAGE.stepOne}
                  onSwiper={(instance) => setSwiperInstance(instance)}
                >
                  {stepKey.map((step, stepIndex) => {
                    const StepComponent = stepComponents[RENDER_PAGE[step]];
                    return (
                      <SwiperSlide key={stepIndex} virtualIndex={stepIndex}>
                        {stepIndex === currentSteps && StepComponent && (
                          <StepComponent />
                        )}
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </>
            </div>
          )}
        </div>
      </div>
      <MNLoader />
    </MNPageNavAnimation>
  );
};

export default CreateAccount;

import "./CreateAccount.scss";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useBreakpoint } from "utils/global";
import { useMNLoaderStore } from "components/MNLoader/store";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { usePageStore } from "stores/global/page";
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
//   const { cleanUpSetup, memberProfileDetails } = useMemberProfileSetupStore(
//     (store) => {
//       return {
//         cleanUpSetup: store.cleanUpSetup,
//         memberProfileDetails: store.memberProfileDetails,
//       };
//     },
//     shallow
//   );
  const { contentRef } = usePageStore();

//   const { loadingMemberProfile } = useMemberDetailsProvider({
//     firstName:
//       formatToTitleCase(
//         initialProfileDetails?.memberProfile.profile.personal.firstName
//       ) ?? "",
//     middleName:
//       formatToTitleCase(
//         initialProfileDetails?.memberProfile.profile.personal.middleName
//       ) ?? "",
//     lastName:
//       formatToTitleCase(
//         initialProfileDetails?.memberProfile.profile.personal.lastName
//       ) ?? "",
//     suffix:
//       formatToTitleCaseExtensionName(
//         initialProfileDetails?.memberProfile.profile.personal.suffix
//       ) ?? "",
//     dateOfBirth:
//       initialProfileDetails?.memberProfile.profile.personal.dateOfBirth ?? "",
//     gender:
//       initialProfileDetails?.memberProfile.profile.personal.gender ??
//       ("" as GenderType | string | object),
//   });

//   useEffect(() => {
//     if (memberProfileDetails && memberProfileDetails.currentStep) {
//       setCurrentSteps(memberProfileDetails.currentStep - 1); // render page start at 0
//     }
//     console.log(memberProfileDetails?.currentStep, "currentSTep");
//   }, [memberProfileDetails, memberProfileDetails?.currentStep]);

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper && swiperInstance) {
      swiper.current.swiper.slideTo(currentSteps);
    }
  }, [currentSteps, swiper, swiperInstance]);

  const scrollToTop = () => {
    if (contentRef && contentRef.current) {
      contentRef.current.scrollToTop(500);
    }
  };

  useEffect(() => {
    if (contentRef && contentRef.current) {
      scrollToTop();
    }
  }, [currentSteps, contentRef]);

//   useEffect(() => {
//     return () => {
//       cleanUpSetup();
//     };
//   }, []);

  const { 
    isMNLoading, 
    // setIsMNLoading 
  } = useMNLoaderStore();

//   useEffect(() => {
//     setIsMNLoading(loadingMemberProfile);
//   }, [loadingMemberProfile]);

  return (
    <MNPageNavAnimation>
      <div
        className={`public-profile-screen ${breakpoint} 
          ${/*!memberProfileDetails ? "loading" : ""*/ ""}
        `}
      >
        <div className="mn-bg-pattern" />
        <div className="pub-profile-setup-container">
          {!isMNLoading && /*memberProfileDetails &&*/ (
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

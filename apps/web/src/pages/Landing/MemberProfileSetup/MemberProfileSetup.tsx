import "./MemberProfileSetup.scss";

import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import { useEffect, useRef, useState } from "react";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { RENDER_PAGE, STEPPER_HEADER } from "./config";

import MNStepper from "components/MNStepper/MNStepper";
import { useMemberProfileSetupStore } from "./store";
import { usePageStore } from "../../../stores/global/page";
import { shallow } from "zustand/shallow";
import { useMemberDetailsProvider } from "./provider";

// import { MNLoader } from "../../../components/MNLoader/MNLoader";
import { useMNLoaderStore } from "../../../components/MNLoader/store";
import { GenderType } from "../../../types/Global/constants";
import { useVerifyProfileStore } from "../Verification/store";
import PersonalInfo from "./PersonalInfo/PersonalInfo";
// import ESigInfo from "./ESigInfo/ESigInfo";
import AdditionalInfo from "./AdditionalInfo/AdditionalInfo";
import OverviewSummary from "./OverviewSummary/OverviewSummary";
import { MNLoader } from "../../../components/MNLoader/MNLoader";
import {
  formatToTitleCase,
  formatToTitleCaseExtensionName,
} from "utils/lib/common";

const stepComponents = {
  [RENDER_PAGE.stepOne]: PersonalInfo,
  // [RENDER_PAGE.stepTwo]: ESigInfo,
  [RENDER_PAGE.stepTwo]: AdditionalInfo,
  [RENDER_PAGE.stepThree]: OverviewSummary,
};
const stepKey = Object.keys(STEPPER_HEADER) as (keyof typeof STEPPER_HEADER)[];

const MemberProfileSetup = () => {
  const breakpoint = useBreakpoint();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const swiper = useRef<SwiperRef>(null);
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const { cleanUpSetup, memberProfileDetails } = useMemberProfileSetupStore(
    (store) => {
      return {
        cleanUpSetup: store.cleanUpSetup,
        memberProfileDetails: store.memberProfileDetails,
      };
    },
    shallow
  );
  const { contentRef } = usePageStore();
  const { initialProfileDetails } = useVerifyProfileStore((store) => {
    return {
      initialProfileDetails: store.initialProfileDetails,
    };
  }, shallow);

  const { loadingMemberProfile } = useMemberDetailsProvider({
    firstName:
      formatToTitleCase(
        initialProfileDetails?.memberProfile.profile.personal.firstName
      ) ?? "",
    middleName:
      formatToTitleCase(
        initialProfileDetails?.memberProfile.profile.personal.middleName
      ) ?? "",
    lastName:
      formatToTitleCase(
        initialProfileDetails?.memberProfile.profile.personal.lastName
      ) ?? "",
    suffix:
      formatToTitleCaseExtensionName(
        initialProfileDetails?.memberProfile.profile.personal.suffix
      ) ?? "",
    dateOfBirth:
      initialProfileDetails?.memberProfile.profile.personal.dateOfBirth ?? "",
    gender:
      initialProfileDetails?.memberProfile.profile.personal.gender ??
      ("" as GenderType | string | object),
  });

  useEffect(() => {
    if (memberProfileDetails && memberProfileDetails.currentStep) {
      setCurrentSteps(memberProfileDetails.currentStep - 1); // render page start at 0
    }
    console.log(memberProfileDetails?.currentStep, "currentSTep");
  }, [memberProfileDetails, memberProfileDetails?.currentStep]);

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

  useEffect(() => {
    return () => {
      cleanUpSetup();
    };
  }, []);

  const { isMNLoading, setIsMNLoading } = useMNLoaderStore();

  useEffect(() => {
    setIsMNLoading(loadingMemberProfile);
  }, [loadingMemberProfile]);

  return (
    <MNPageNavAnimation>
      <div
        className={`public-profile-screen ${breakpoint} ${
          !memberProfileDetails ? "loading" : ""
        }`}
      >
        <div className="mn-bg-pattern" />
        <div className="pub-profile-setup-container">
          {!isMNLoading && memberProfileDetails && (
            <div className="setup-profile-contents mn-card secondary">
              <>
                <MNStepper stepHeader={STEPPER_HEADER} />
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

export default MemberProfileSetup;

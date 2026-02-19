import "./MemberLinkedIds.scss";
import "swiper/css";
import { useRef, useState } from "react";
import { IonButton } from "@ionic/react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useIdWidgetStore } from "./IdWidget/useIdWidgetStore";
import { useMemberCardStore } from "../Home/EmployeeView/store";
import { useUpdateActiveTab } from "utils/hooks/useSwiperHelpers";
import { shallow } from "zustand/shallow";
import { RENDER_PAGE_IDS } from "./IdWidget/config";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBackButton from "components/MNBackButton/MNBackButton";
import VerifiedIds from "./IdWidget/VerifiedIds/VerifiedIds";
import DependentsId from "./IdWidget/DependentsId/DependentsId";
import OtherIds from "./IdWidget/OthersId/OthersId";

const MemberLinkedIds = () => {
  const breakpoint = useBreakpoint();
  const [isDependentAccount] = useAuthStore((store) => [store.isDependentAccount], shallow);
  const { renderPage, setRenderPage } = useIdWidgetStore();
  const { idCards } = useMemberCardStore();
  const swiper = useRef<SwiperRef>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );

  useUpdateActiveTab(swiperInstance, renderPage);

  const handleTabClick = (index: number) => {
    setRenderPage(index);
  };

  return (
    <MNPageNavAnimation>
      <div className={`mm-linked-ids-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="mm-linked-ids-container">
          <div className="mm-linked-ids-container-swiper">
            <div className="mm-linked-ids-tabs">
              {" "}
              {/* Tabs header and buttons */}
              <IonButton
                fill={"clear"}
                className={`tab-btn ${
                  renderPage === RENDER_PAGE_IDS.verified
                    ? "active"
                    : "not-active"
                }`}
                onClick={() => handleTabClick(RENDER_PAGE_IDS.verified)}
              >
                Verified IDs
              </IonButton>
              {!isDependentAccount && (
                <IonButton
                  fill={"clear"}
                  className={`tab-btn ${
                    renderPage === RENDER_PAGE_IDS.dependent
                      ? "active"
                      : "not-active"
                  }`}
                  onClick={() => {
                    handleTabClick(RENDER_PAGE_IDS.dependent);
                  }}
                >
                  Dependent IDs
                </IonButton>
              )}
              <IonButton
                fill={"clear"}
                className={`tab-btn ${
                  renderPage === RENDER_PAGE_IDS.other ? "active" : "not-active"
                }`}
                onClick={() => handleTabClick(RENDER_PAGE_IDS.other)}
              >
                Other IDs
              </IonButton>
            </div>
            {idCards !== null && (
              <Swiper
                className="SwiperIds"
                ref={swiper}
                noSwiping={true}
                allowTouchMove={false}
                slidesPerView={1}
                initialSlide={renderPage}
                onSwiper={(instance) => setSwiperInstance(instance)}
              >
                <SwiperSlide>
                  {renderPage === RENDER_PAGE_IDS.verified && (
                    <VerifiedIds />
                  )}
                </SwiperSlide>
                <SwiperSlide>
                  {renderPage === RENDER_PAGE_IDS.dependent && !isDependentAccount && 
                    <DependentsId />
                  }
                </SwiperSlide>
                <SwiperSlide>
                  {renderPage === RENDER_PAGE_IDS.other && (
                    <OtherIds />
                  )}
                </SwiperSlide>
              </Swiper>
            )}
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberLinkedIds;

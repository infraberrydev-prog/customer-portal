import "./MemberLinkedIds.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
// import IdWidget from "./IdWidget/IdWidget";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useAuthStore } from "../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { iMemberLinkedId } from "../../../types/User/users";
// import { compact, concat, filter } from "lodash";
import { useRef, useEffect } from "react";
import { useIdWidgetStore } from "./IdWidget/useIdWidgetStore";
import { useLinkedIdStore } from "../Home/PayorView/store";
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import "swiper/css";
import { RENDER_PAGE_IDS } from "./IdWidget/config";
import { IonButton } from "@ionic/react";
import DependentsId from "./DependentsId/DependentsId";
import PrincipalIds from "./PrincipalIds/PrincipalIds";
import OtherIds from "./OthersId/OthersId";
import { compact, concat, filter } from "lodash";
import { VERIFY_IDS_CONFIG } from "types/Global/constants";

const MemberLinkedIds = () => {
  const breakpoint = useBreakpoint();
  const [authUser, isDependentAccount] = useAuthStore(
    (store) => [store.authUser, store.isDependentAccount],
    shallow
  );
  const { renderPage, setRenderPage } = useIdWidgetStore();
  const { linkedIds } = useLinkedIdStore();
  const swiper = useRef<SwiperRef>(null);

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  const allLinkIds = compact(
    concat(authUser?.verifyIds, authUser?.linkedIds) || []
  ).map((id: iMemberLinkedId) => ({
    ...id,
    cardNumber: id.type === "PHI" ? id.idNo : id.cardNumber,
  }));

  const filterVerifiedIds = filter(
    allLinkIds,
    (ids: iMemberLinkedId) => ids.isVerified
  );

  const filterLinkedIds = linkedIds
    ? (compact(
        linkedIds
          .filter((card) => card.type !== VERIFY_IDS_CONFIG.philHealthId.id)
          .map((card) => {
            return {
              type: card.type,
              description: card.description,
              cardNumber: card.idNo,
              frontIdUrl: card.frontIdUrl,
              backIdUrl: card.backIdUrl,
              dateVerified: card.dateVerified,
              dateCreated: card.dateCreated,
              isVerified: card.isVerified,
            };
          })
      ) as iMemberLinkedId[])
    : [];

  const handleTabClick = (index: number) => {
    setRenderPage(index);
  };

  return (
    <MNPageNavAnimation>
      <div className={`mm-linked-ids-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        {/*<div className="mm-linked-ids-header">Your Linked IDs</div>*/}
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
            <Swiper
              className="SwiperIds"
              ref={swiper}
              noSwiping={true}
              allowTouchMove={false}
              slidesPerView={1}
              initialSlide={renderPage}
            >
              <SwiperSlide>
                {renderPage === RENDER_PAGE_IDS.verified && (
                  // <IdWidget
                  //   title="Verified IDs"
                  //   idWidgetType="verified"
                  //   memberLinkedIds={filterVerifiedIds as iMemberLinkedId[]}
                  // />
                  <PrincipalIds
                    verifiedIds={filterVerifiedIds as iMemberLinkedId[]}
                  />
                )}
              </SwiperSlide>

              <SwiperSlide>
                {renderPage === RENDER_PAGE_IDS.dependent &&
                  !isDependentAccount && <DependentsId />}
              </SwiperSlide>
              <SwiperSlide>
                {renderPage === RENDER_PAGE_IDS.other && (
                  // <IdWidget
                  //   title="Other IDs"
                  //   idWidgetType="other"
                  //   memberLinkedIds={filterLinkedIds as iMemberLinkedId[]}
                  // />
                  <OtherIds cards={filterLinkedIds as iMemberLinkedId[]} />
                )}
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberLinkedIds;

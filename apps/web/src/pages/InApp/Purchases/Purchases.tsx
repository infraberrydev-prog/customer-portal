import "./Purchases.scss";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { IonButton } from "@ionic/react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react"; 
import { keyBy } from "lodash";
import { useRouteAnimationStore } from "stores/navigation/animation";
import { useBreakpoint } from "utils/global";
import { usePurchasesStore } from "./store";
// import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import {
  useSwiperAutoHeight,
  useUpdateActiveTab,
} from "utils/hooks/useSwiperHelpers";
import { RENDER_PAGE } from "./config";
// import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import PurchasedProducts from "./PurchaseProducts/PurchaseProducts";

interface Tab {
  key: number;
  label: string;
  TabComponent: React.ComponentType;
}

const Purchases = () => {
  const ActivePurchasedProducts: React.FC = () => (
    <PurchasedProducts isActive={true} />
  );

  const ExpiredPurchasedProducts: React.FC = () => (
    <PurchasedProducts isActive={false} />
  );

  const tabs: Tab[] = [
    { key: RENDER_PAGE.active, label: "Active", TabComponent: ActivePurchasedProducts },
    { key: RENDER_PAGE.expired, label: "Expired", TabComponent: ExpiredPurchasedProducts },
  ];

  // const { goTo } = useNavigateAnimation();
  const { prevUrl } = useRouteAnimationStore();
  const { setRenderPage, renderPage } = usePurchasesStore();
  const breakpoint = useBreakpoint();
  const [searchParams] = useSearchParams();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const swiper = useRef<SwiperRef>(null);

  const tabsByKey = keyBy(tabs, "key");
  const currentTab = tabsByKey[renderPage] ?? "";

  const handleTabClick = (index: number) => {
    setRenderPage(index);
  };

  useEffect(() => {
    const toTab = Number(searchParams.get("renderPage"));
    if (toTab) setRenderPage(toTab);
  }, [searchParams]);

  useEffect(() => {
    if (typeof prevUrl === "string" && !prevUrl.startsWith("/purchases")) {
      setRenderPage(RENDER_PAGE.active);
    }
  }, [prevUrl]);

  useSwiperAutoHeight(swiperInstance);
  useUpdateActiveTab(swiperInstance, renderPage);

  return (
    <MNPageNavAnimation>
      <div className={`shop-page-container ${breakpoint}`}>
        <div className="shop-header"> Purchases </div>
        <div
          className={`shop-content ${currentTab?.label?.toLowerCase()} ${breakpoint}`}
        >
          <div className="tabs">
            {tabs.map(({ key, label }) => (
              <IonButton
                key={key}
                fill="clear"
                className={`tab-btn ${
                  renderPage === key ? "active" : "not-active"
                } ${breakpoint}`}
                onClick={() => handleTabClick(key)}
              >
                {label}
              </IonButton>
            ))}
          </div>

          <Swiper
            ref={swiper}
            noSwiping={true}
            allowTouchMove={false}
            slidesPerView="auto"
            initialSlide={RENDER_PAGE.active}
            autoHeight={true}
            onSwiper={(instance) => setSwiperInstance(instance)}
          >
            {tabs.map(({ key, TabComponent }) => (
              <SwiperSlide key={key}>
                <div className={`shop-tab-container ${breakpoint}`}>
                  <TabComponent />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Purchases;

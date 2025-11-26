import { useEffect, useRef, useState } from "react";

import { IonButton } from "@ionic/react";
import { isEmpty, keyBy } from "lodash";
import { useSearchParams } from "react-router-dom";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";

import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useRouteAnimationStore } from "stores/navigation/animation";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import {
  useSwiperAutoHeight,
  useUpdateActiveTab,
} from "utils/hooks/useSwiperHelpers";

import Catalog from "./Catalog/Catalog";
import { RENDER_PAGE } from "./config";
import Dashboard from "./Dashboard/Dashboard";
import { brandsList } from "./dummy";
import HistoryList from "./History/HistoryList/HistoryList";
import { useReferralsStore } from "./store";

import "./Shop.scss";

import { ProductsIcon } from "assets/index";

interface Tab {
  key: number;
  label: string;
  TabComponent: React.ComponentType;
}

const Shop = () => {
  const tabs: Tab[] = [
    { key: RENDER_PAGE.catalog, label: "Catalog", TabComponent: Catalog },
    { key: RENDER_PAGE.dashboard, label: "Dashboard", TabComponent: Dashboard },
    { key: RENDER_PAGE.history, label: "History", TabComponent: HistoryList },
  ];

  const { goTo } = useNavigateAnimation();
  const { hasUnlockedBrands } = useReferralsStore();
  const { setRenderPage, renderPage, updatedBrandsList, setUpdatedBrandsList } =
    useReferralsStore();

  const breakpoint = useBreakpoint();

  const { prevUrl } = useRouteAnimationStore();
  const [searchParams] = useSearchParams();
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const swiper = useRef<SwiperRef>(null);

  const tabsByKey = keyBy(tabs, "key");
  const currentTab = tabsByKey[renderPage] ?? "";

  const viewBag = () => goTo(ROUTES_URL.shop.bag);

  const handleTabClick = (index: number) => {
    setRenderPage(index);
  };

  useEffect(() => {
    const toTab = Number(searchParams.get("renderPage"));
    if (toTab) setRenderPage(toTab);
  }, [searchParams]);

  useEffect(() => {
    if (isEmpty(updatedBrandsList)) setUpdatedBrandsList(brandsList);
  }, brandsList);

  useEffect(() => {
    if (typeof prevUrl === "string" && !prevUrl.startsWith("/shop")) {
      setRenderPage(RENDER_PAGE.catalog);
    }
  }, [prevUrl]);

  useSwiperAutoHeight(swiperInstance);
  useUpdateActiveTab(swiperInstance, renderPage);

  return (
    <MNPageNavAnimation>
      <div className={`shop-page-container ${breakpoint}`}>
        <div className="shop-header">
          Shop
          {/* TODO: Create common component for this as it is used in other page */}
          {/* TODO: temporarily hide "add to bag" features */}
          {hasUnlockedBrands && (
            <MNButton
              className="bag"
              fill="outline"
              size="medium"
              onClick={viewBag}
            >
              <ProductsIcon />
            </MNButton>
          )}
        </div>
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
            initialSlide={RENDER_PAGE.catalog}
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

export default Shop;

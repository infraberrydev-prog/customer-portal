import { useEffect, useRef, useState } from "react";

import { IonButton } from "@ionic/react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";

import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";

import Catalog from "./Catalog/Catalog";
import { RENDER_PAGE } from "./config";
import Dashboard from "./Dashboard/Dashboard";
import HistoryList from "./History/HistoryList/HistoryList";
import { useReferralsStore } from "./store";

import "./Shop.scss";

import { ProductsIcon } from "assets/index";
import { brandsList } from "./dummy";
import { isEmpty, keyBy } from "lodash";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useSearchParams } from "react-router-dom";

interface Tab {
  key: number;
  label: string;
  TabComponent: React.ComponentType<{ updateSwiperHeight: () => void }>;
}

const Shop = () => {
  const tabs: Tab[] = [
    { key: RENDER_PAGE.catalog, label: "Catalog", TabComponent: Catalog },
    { key: RENDER_PAGE.dashboard, label: "Dashboard", TabComponent: Dashboard },
    { key: RENDER_PAGE.history, label: "History", TabComponent: HistoryList },
  ];

  const [searchParams] = useSearchParams();
  const breakpoint = useBreakpoint();
  const { setRenderPage, renderPage, updatedBrandsList, setUpdatedBrandsList } =
    useReferralsStore();
  const swiper = useRef<SwiperRef>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const { goTo } = useNavigateAnimation();
  const viewBag = () => goTo(ROUTES_URL.shop.bag);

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
    if (isEmpty(updatedBrandsList)) setUpdatedBrandsList(brandsList);
  }, brandsList);

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
      swiper.current.swiper.update();
    }
  }, [renderPage, swiper]);

  const updateSwiperHeight = () => {
    if (swiperInstance) {
      swiperInstance.updateAutoHeight();
    }
  };

  // ====JSX
  return (
    <MNPageNavAnimation>
      <div className={`shop-page-container ${breakpoint}`}>
        <div className="shop-header">
          Shop
          {/* TODO: Create common component for this as it is used in other page */}
          <MNButton
            className="bag"
            fill="outline"
            size="medium"
            onClick={viewBag}
          >
            <ProductsIcon />
          </MNButton>
        </div>
        <div
          className={`shop-content ${currentTab.label.toLowerCase()} ${breakpoint}`}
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
                <div className={`mn-flex column gap-24 ${breakpoint}`}>
                  <TabComponent updateSwiperHeight={updateSwiperHeight} />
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

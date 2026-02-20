import "./Purchases.scss";
import { useEffect, useRef, useState } from "react";
import { addOutline } from "ionicons/icons";
import { useSearchParams } from "react-router-dom";
import { IonButton, IonIcon } from "@ionic/react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react"; 
import { keyBy } from "lodash";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
// import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { usePurchasesStore } from "./store";
import { useRouteAnimationStore } from "stores/navigation/animation";
import {
  useSwiperAutoHeight,
  useUpdateActiveTab,
} from "utils/hooks/useSwiperHelpers";
import { RENDER_PAGE } from "./config";
import { MNButton } from "components/MNButton/MNButton";
// import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import PurchasedProducts from "./PurchaseProducts/PurchaseProducts";
import ProductCodeDialog from "./ProductCodeDialog/ProductCodeDialog";

interface Tab {
  key: number;
  label: string;
  TabComponent: React.ComponentType;
}

const Purchases = () => {
  const ActivePurchasedProducts: React.FC = () => (
    <PurchasedProducts status={"active"} activateButton={activateButton} />
  );

  const ExpiredPurchasedProducts: React.FC = () => (
    <PurchasedProducts status={"expired"} activateButton={activateButton} />
  );

  const tabs: Tab[] = [
    { key: RENDER_PAGE.active, label: "Active", TabComponent: ActivePurchasedProducts },
    { key: RENDER_PAGE.expired, label: "Expired", TabComponent: ExpiredPurchasedProducts },
  ];

  // const { goTo } = useNavigateAnimation();
  const { prevUrl } = useRouteAnimationStore();
  const { setRenderPage, renderPage } = usePurchasesStore();
  const { showDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const tabsByKey = keyBy(tabs, "key");
  const currentTab = tabsByKey[renderPage] ?? "";
  const swiper = useRef<SwiperRef>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const [searchParams] = useSearchParams();

  const handleTabClick = (index: number) => {
    setRenderPage(index);
  };

  const activateButton = (
    <MNButton
      color="primary"
      fill="outline"
      className="activate-product-btn"
      onClick={() => {
        showDialog({    // TO DO: fix integration for activate product to allow user to chose which product to activate
          dialogComponent: <ProductCodeDialog />,
          hideCloseBtn: false,
        });
      }}
    >
      <IonIcon src={addOutline} /> Activate Product
    </MNButton>
  );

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
      <div className={`purchase-page-container ${breakpoint}`}>
        <div className="purchase-header"> Purchases </div>
        <div
          className={`purchase-content ${currentTab?.label?.toLowerCase()} ${breakpoint}`}
        >
          <div className="mn-flex row purchase-header">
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
            {breakpoint === "laptop" && 
             renderPage === RENDER_PAGE.active && 
             activateButton}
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
                {renderPage === key && <TabComponent />}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Purchases;

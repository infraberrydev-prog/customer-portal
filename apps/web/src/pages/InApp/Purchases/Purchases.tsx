import "./Purchases.scss";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { addOutline } from "ionicons/icons";
import { useSearchParams } from "react-router-dom";
import { IonButton, IonIcon } from "@ionic/react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react"; 
import { isEmpty, keyBy } from "lodash";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";
import { usePurchasesStore } from "./store";
import { useRouteAnimationStore } from "stores/navigation/animation";
import {
  useSwiperAutoHeight,
  useUpdateActiveTab,
} from "utils/hooks/useSwiperHelpers";
import { RENDER_PAGE } from "./config";
import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import PurchasedProducts from "./PurchaseProducts/PurchaseProducts";
import ProductCodeDialog from "./ProductCodeDialog/ProductCodeDialog";
import MNBackButton from "components/MNBackButton/MNBackButton";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";

interface Tab {
  key: number;
  label: string;
  TabComponent: React.ReactNode;
}

const Purchases = () => {
  const breakpoint = useBreakpoint();
  const swiper = useRef<SwiperRef>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const [hasData, setHasData] = useState(true);
  const [searchParams] = useSearchParams();
  const { prevUrl } = useRouteAnimationStore();
  const { activationSources } = useProfileSetupStore();
  const { setRenderPage, renderPage } = usePurchasesStore();
  const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const activateButton = (
    <MNButton
      color="primary"
      fill="outline"
      className="activate-product-btn"
      onClick={
        useCallback(() => {
          showDialog({
            dialogComponent: <ProductCodeDialog />,
            hideCloseBtn: false,
          });
        }, [])
      }
    >
      <IonIcon src={addOutline} /> Activate Product
    </MNButton>
  );

  const ActivePurchasedProducts = useMemo(() => (
    <PurchasedProducts 
      status={"active"} 
      activateButton={activateButton}
      data={setHasData} 
    />
  ), [activateButton]);

  const ExpiredPurchasedProducts = useMemo(() => (
    <PurchasedProducts 
      status={"expired"} 
      activateButton={activateButton} 
      data={setHasData}
    />
  ), [activateButton]);

  const tabs: Tab[] = [
    { key: RENDER_PAGE.active, label: "Active", TabComponent: ActivePurchasedProducts },
    { key: RENDER_PAGE.expired, label: "Expired", TabComponent: ExpiredPurchasedProducts },
  ];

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

  useEffect(() => {
    if (!isEmpty(activationSources)) {
      showDialog({
        dialogComponent: <ProductCodeDialog />,
        hideCloseBtn: false,
      });
    }
  }, [activationSources]);

  useSwiperAutoHeight(swiperInstance);
  useUpdateActiveTab(swiperInstance, renderPage);

  return (
    <MNPageNavAnimation>
      <div className={`purchase-page-container ${breakpoint}`}>
        <MNBackButton 
          label="Back" 
          onClick={() => {
            if (!prevUrl || prevUrl === ROUTES_URL.purchases.index) {
              goTo(ROUTES_URL.home.index);
            } else {
              goTo(-1);
            }
          }}
        />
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
             hasData &&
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
                {TabComponent}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Purchases;

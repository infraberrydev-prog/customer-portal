import "./PurchaseProducts.scss";
import { IonIcon, IonLabel } from "@ionic/react";
import { addOutline } from "ionicons/icons";
import { NoSearchResult } from "assets/index";
import { isEmpty } from "lodash";
import { isValidImageUrl } from "utils/lib/common";
// import { useAuthStore } from "stores/global/auth";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { usePurchaseProductList } from "./hooks/usePurchaseProductList";
import { MNButton } from "components/MNButton/MNButton";
import ROUTES_URL from "routes/constants/routes";
import ProductCodeDialog from "../ProductCodeDialog/ProductCodeDialog";
import MNStatusBadge from "components/MNStatusBadge/MNStatusBadge";
import NoProductImg from "assets/no-product.png";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";

const PurchasedProducts = ({ isActive }: { isActive: string }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  // const { authUser } = useAuthStore();
  const { 
    data: purchaseListData, 
    // refetch: refetchPurchaseList,
    // isFetching: isFetchingPurchaseList,
  } = usePurchaseProductList({
    // memberId: authUser?.account.id ?? "", 
    memberId: "9xzKvJ96HV",
    status: isActive,
  });
  
  return (
    <div className={`purchased-products-page ${breakpoint}`}>
      <div className="mn-flex column gap-24">
        {(isActive === "active") && (
          <MNButton // TO DO: fix integration for activate product to allow user to chose which product to activate
            color="primary"
            fill="outline"
            className="activate-product-btn"
            onClick={() => {
              showDialog({
                dialogComponent: <ProductCodeDialog />,
                hideCloseBtn: false,
              });
            }}
          >
            <IonIcon src={addOutline} /> Activate Product
          </MNButton>
        )}
        {!isEmpty(purchaseListData?.data) ? (
          <div className="mn-flex column purchased-products-ctnr">
            {purchaseListData?.data.map((purchase) => (
              <div
                className={`mn-flex row gap-16 purchased-products-body item-center ${breakpoint}`}
                key={purchase.productId}
                onClick={() => {
                  goTo(
                    ROUTES_URL.purchases.viewPurchase.replace(
                      ":id",
                      String(purchase.productId)
                    )
                  );
                }}
              >
                <div className="product-img">
                  <img src={isValidImageUrl(purchase.productImg) ? purchase.productImg : NoProductImg} />
                </div>
                <div className={`mn-flex column product-details ${breakpoint}`}>
                  <div className="brand-name">{purchase.catalogName}</div>
                  <div className="product-name">{purchase.productName}</div>
                  <div className="mn-flex row gap-16 other-details">
                    <MNStatusBadge status={purchase.status.toLowerCase()} />
                    <IonLabel className="purchase-date">
                      {" "}
                      Purchase Date: {purchase.purchaseDate}{" "}
                    </IonLabel>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ):(
          <MNNoResultsAvailable
            icon={<NoSearchResult />}
            text="No purchased products."
            description="Please purchase a product first, thank you."
          />
        )}
      </div>
    </div>
  );
};

export default PurchasedProducts;

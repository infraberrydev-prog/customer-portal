import "./PurchaseProducts.scss";
import { IonIcon, IonLabel } from "@ionic/react";
import { dummyPurchases } from "./dummy";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { MNButton } from "components/MNButton/MNButton";
import ProductCodeDialog from "../ProductCodeDialog/ProductCodeDialog";
import { addOutline } from "ionicons/icons";
import MNStatusBadge from "components/MNStatusBadge/MNStatusBadge";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const PurchasedProducts = ({ isActive = true }: { isActive: boolean }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const activePurchases = dummyPurchases.filter(
    (purchase) => purchase.isActive === true
  );
  const expiredPurchases = dummyPurchases.filter(
    (purchase) => purchase.isActive === false
  );
  const displayPurchases = isActive ? activePurchases : expiredPurchases;

  return (
    <div className={`purchased-products-page ${breakpoint}`}>
      <div className="mn-flex column gap-24">
        {isActive && (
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
        <div className="mn-flex column purchased-products-ctnr">
          {displayPurchases.map((purchase) => (
            <div
              className={`mn-flex row gap-16 purchased-products-body item-center ${breakpoint}`}
              key={purchase.id}
              onClick={() => {
                goTo(
                  ROUTES_URL.purchases.viewPurchase.replace(
                    ":id",
                    String(purchase.id)
                  )
                );
              }}
            >
              <div className="product-img">
                <img src={purchase.productImg} />
              </div>
              <div className={`mn-flex column product-details ${breakpoint}`}>
                <div className="brand-name">{purchase.brandName}</div>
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
      </div>
    </div>
  );
};

export default PurchasedProducts;

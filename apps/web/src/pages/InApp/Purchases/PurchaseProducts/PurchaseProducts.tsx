import "./PurchaseProducts.scss";
import { IonLabel } from "@ionic/react";
import { dummyPurchases } from "./dummy";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import ProductCodeDialog from "../ProductCodeDialog/ProductCodeDialog";

const PurchasedProducts = ({
  isActive=true,
}:{
  isActive: boolean;
}) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();

  const activePurchases = dummyPurchases.filter((purchase) => purchase.isActive === true);
  const expiredPurchases = dummyPurchases.filter((purchase) => purchase.isActive === false);
  const displayPurchases = isActive ? activePurchases : expiredPurchases;

  return (
    <div className={`purchased-products-page`}>
      <div className="mn-flex column gap-24">
        <div className="mn-flex column purchased-products-ctnr">
          {displayPurchases.map((purchase) => (
            <div
              className={`mn-flex row gap-16 purchased-products-body item-center ${breakpoint}`}
              key={purchase.id}
              onClick={() => {
                showDialog({ 
                  dialogComponent: (
                    <ProductCodeDialog />
                  ),
                  hideCloseBtn: false,
                });
                // goTo(ROUTES_URL.shop.viewBrand.replace(":id", String(brand.id)));
              }}
            >
              <div className="product-img"> 
                <img src={purchase.productImg} />
              </div>
              <div className={`mn-flex column product-details ${breakpoint}`}>
                <div className="brand-name">{purchase.brandName}</div>
                <div className="product-name">{purchase.productName}</div>
                <div className="mn-flex row gap-16 other-details">
                  <IonLabel 
                    className={`mn-status-container ${purchase.status.toLowerCase()}`}
                  >
                    {purchase.status}
                  </IonLabel>
                  <IonLabel className="purchase-date"> Purchase Date: {purchase.purchaseDate} </IonLabel>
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

import "./ViewProduct.scss";
import { useBreakpoint } from "utils/global";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { arrowBack } from "ionicons/icons";
import { useParams } from "react-router-dom";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { formatCurrency } from "utils/lib/common";
import { brandsList } from "pages/InApp/Shop/dummy";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";

const ViewProduct = () => {
  const breakpoint = useBreakpoint();
  const { id1, id2 } = useParams();
  const { goTo } = useNavigateAnimation();

  const selectedBrand = brandsList.find((brand) => brand.name.toLowerCase() === id1?.toLowerCase());
  const selectedProduct = selectedBrand?.products.find((product) => product.url.toLowerCase() === id2?.toLowerCase());

  const relatedProducts = selectedBrand?.products.filter(
    (product) => product.url.toLowerCase() !== selectedProduct?.url.toLowerCase()
  );

  const renderRelatedProducts = (
    <div className={`product-list-items ${breakpoint}`}>
      {relatedProducts?.map((product, index) => (
        <div
          className={`mn-flex product ${breakpoint}`}
          key={index}
          onClick={() => {
            goTo(
              ROUTES_URL.shop.viewProduct
                .replace(":id1", selectedBrand?.name || "")
                .replace(":id2", product.url)
              );
          }}
        >
          <div className="product-img-wrapper">
            <IonImg src={product.image} className="product-img" />
          </div>
          <div className={`mn-flex column product-details ${breakpoint}`}>                    
            <div className="product-price">{formatCurrency(String(product.price))}</div>
            <div className="product-name">{product.label}</div>
            <div className="product-description">{product.description}</div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <MNPageNavAnimation>
      <div className="product">
        <div className="product-header">
          <IonLabel
            className="mm-shop-products-back-btn"
            onClick={() => {
              goTo(-1);
            }}
          >
            <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
            Back
          </IonLabel>
        </div>
        <div className={`mn-flex column gap-32 product-container ${breakpoint}`}>
          <div className={`mn-flex row gap-32 product-wrapper ${breakpoint}`}>
            <div className="product-img-wrapper">
              <IonImg src={selectedProduct?.image} className="product-img"/>
            </div>
            <div className="mn-flex column product-details">                    
              <div className="product-price">{formatCurrency(String(selectedProduct?.price))}</div>
              <div className="product-name">{selectedProduct?.label}</div>
              <div className="product-description">{selectedProduct?.description}</div>
            </div>
          </div>           
          <div className={`product-benefits ${breakpoint}`}>
            <span className="title"> What You'll Get: </span>
            <div className="contents">
              {selectedProduct?.benefits.map((benefit, index) => {
                return (
                  <li key={index} className="benefits-section">
                    <ol className="benefit">
                      {benefit}
                    </ol>
                  </li>
                )
              })}
            </div>
          </div>
          <div className={`related-products ${breakpoint}`}>
            <div className="title"> Related Products </div>
            {renderRelatedProducts}
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};
  
export default ViewProduct;
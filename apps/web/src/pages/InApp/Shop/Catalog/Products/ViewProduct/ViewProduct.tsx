import "./ViewProduct.scss";
import { useEffect, useState } from "react";
import { useBreakpoint } from "utils/global";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { arrowBack, checkmarkOutline } from "ionicons/icons";
import { AddBagIcon } from "assets/index";
import { useParams } from "react-router-dom";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useReferralsStore } from "pages/InApp/Shop/store";
import { MNButton } from "components/MNButton/MNButton";
import { MNInputStepper } from "components/MNInputStepper/MNInputStepper";
import { formatCurrency } from "utils/lib/common";
import ProductList, { BrandDetails } from "../ProductList/ProductList";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";

const ViewProduct = () => {
  const breakpoint = useBreakpoint();
  const { id1, id2 } = useParams();
  const { goTo } = useNavigateAnimation();
  const { updatedBrandsList } = useReferralsStore();
  const [quantity, setQuantity] = useState(1);
  const [isAddedToBag, setIsAddedToBag] = useState(false);
  const [goToBag, setGoToBag] = useState(false);

  const handleRedirectToTransactionDetails = () => {
    goTo(ROUTES_URL.shop.transactionDetails.replace(":id", "1239128631786"));
  };

  const selectedBrand = updatedBrandsList.find(
    (brand) => brand.name.toLowerCase() === id1?.toLowerCase()
  );
  const selectedProduct = selectedBrand?.products.find(
    (product) => product.url.toLowerCase() === id2?.toLowerCase()
  );

  const relatedProducts: BrandDetails | undefined = selectedBrand
    ? {
        ...selectedBrand,
        products: selectedBrand.products.filter(
          (product) =>
            product.url.toLowerCase() !== selectedProduct?.url.toLowerCase()
        ),
      }
    : undefined;

  useEffect(() => {
    setQuantity(1);
    setIsAddedToBag(false);
    setGoToBag(false);
  }, [id2]);

  return (
    <MNPageNavAnimation>
      <div className={`product ${breakpoint} `}>
        <div className="product-header">
          <IonLabel
            className="mm-shop-products-back-btn"
            onClick={() => {
              setQuantity(1);
              goTo(
                ROUTES_URL.shop.viewBrand.replace(
                  ":id",
                  selectedBrand?.name || ""
                )
              );
            }}
          >
            <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
            Back
          </IonLabel>
        </div>
        <div
          className={`mn-flex column gap-32 product-container ${breakpoint}`}
        >
          <div className={`mn-flex row gap-32 product-wrapper ${breakpoint}`}>
            <div className="product-img-wrapper">
              <IonImg src={selectedProduct?.image} className="product-img" />
            </div>
            <div className="mn-flex column product-details">
              <div className="product-price">
                {formatCurrency(String(selectedProduct?.price))}
              </div>
              <div className="product-name">{selectedProduct?.label}</div>
              <div className="product-description">
                {selectedProduct?.description}
              </div>
              <div className={`mn-flex row product-btn ${breakpoint}`}>
                <MNInputStepper value={quantity} onChange={setQuantity} />
                {isAddedToBag ? (
                  <MNButton
                    className="added-bag-btn"
                    fill="outline"
                    isFormComponent
                  >
                    <div className="mn-flex row gap-8 item-center add-bag">
                      <IonIcon src={checkmarkOutline} />
                      Add to bag
                    </div>
                  </MNButton>
                ) : (
                  <MNButton
                    className="add-bag-btn"
                    fill="solid"
                    color="primary"
                    isFormComponent
                    onClick={() => {
                      setIsAddedToBag(true);
                      setTimeout(() => {
                        setIsAddedToBag(false);
                      }, 3000);
                      setGoToBag(true);
                    }}
                  >
                    <div className="mn-flex row gap-8 item-center add-bag">
                      <IonImg src={AddBagIcon} />
                      Add to bag
                    </div>
                  </MNButton>
                )}
              </div>
            </div>
          </div>
          <div className={`product-benefits ${breakpoint}`}>
            <span className="title"> What You'll Get: </span>
            <div className="contents">
              {selectedProduct?.benefits.map((benefit, index) => {
                return (
                  <li key={index} className="benefits-section">
                    <ol className="benefit">{benefit}</ol>
                  </li>
                );
              })}
            </div>
          </div>
          <div className={`related-products ${breakpoint}`}>
            <div className="title"> Related Products </div>
            <ProductList products={relatedProducts as BrandDetails} />
          </div>
        </div>
      </div>
      {goToBag && (
        <div className="go-to-bag-footer">
          <MNButton
            className="go-to-bag-btn"
            onClick={handleRedirectToTransactionDetails}
          >
            Go to Bag
          </MNButton>
        </div>
      )}
    </MNPageNavAnimation>
  );
};

export default ViewProduct;

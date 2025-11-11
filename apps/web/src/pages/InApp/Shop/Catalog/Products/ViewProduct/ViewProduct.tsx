import "./ViewProduct.scss";
import { useEffect, useState } from "react";
import { useBreakpoint } from "utils/global";
import { useQuery } from "@tanstack/react-query";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { arrowBack, checkmarkOutline } from "ionicons/icons";
import { AddBagIcon } from "assets/index";
import { useParams } from "react-router-dom";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useReferralsStore } from "pages/InApp/Shop/store";
import { MNButton } from "components/MNButton/MNButton";
import { MNInputStepper } from "components/MNInputStepper/MNInputStepper";
import { ProductDetailsData, ProductList } from "types/Shop/catalog";
import { formatCurrency } from "utils/lib/common";
import { getProductDetails } from "services/shop/catalog";
import { isEmpty } from "lodash";
import { iApiResponse } from "types/Global/global";
import ViewProductList from "../ViewProductList/ViewProductList";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";
import NoProductImg from "assets/no-product.png";

const ViewProduct = () => {  
  const { id1, id2 } = useParams();
  const { goTo } = useNavigateAnimation();
  const { productCatalog } = useReferralsStore();
  const [quantity, setQuantity] = useState(1);
  const [isAddedToBag, setIsAddedToBag] = useState(false);
  const [goToBag, setGoToBag] = useState(false);
  const breakpoint = useBreakpoint();

  const { data: productDetails } = useQuery<iApiResponse<ProductDetailsData>> ({
    queryKey: ["GET_PRODUCTS_DETAILS", id1, id2],
    queryFn: () =>
      getProductDetails({
        params: {
          catalogId: id1 || "",
          productId: id2 || "",
        }
      }),
    retry: 0,
    refetchOnWindowFocus: false,
  });
  
  const selectedProduct = productDetails?.data?.catalogProduct;

  const handleRedirectToTransactionDetails = () => {
    goTo(ROUTES_URL.shop.transactionDetails.replace(":id", "1239128631786"));
  };

  const relatedProducts = productCatalog?.filter(     // TO DO: Replace with "covered cases" from api response
    (product) => product.id !== selectedProduct?.id
  );
console.log("selected product: ", selectedProduct);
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
              goTo(ROUTES_URL.shop.viewBrand.replace(":id", id1 || ""));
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
            {!isEmpty(selectedProduct?.imageUrl) ? (
              <div className="product-img-wrapper">
                <IonImg src={selectedProduct?.imageUrl} className="product-img" />
              </div>
            ):(
              <div className="product-img-wrapper">
                <IonImg src={NoProductImg} className="product-img" />
              </div>
            )}
            <div className="mn-flex column product-details">
              <div className="product-price">
                {formatCurrency(String(selectedProduct?.unit_price))}
              </div>
              <div className="product-name">{selectedProduct?.name}</div>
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
          {!isEmpty(selectedProduct?.benefits) && (
            <div className={`product-benefits ${breakpoint}`}>
              <span className="title"> What You'll Get: </span>
              <div className="contents">
                {selectedProduct?.benefits.map((benefit, index) => {
                  return (
                    <li key={index} className="benefits-section">
                      <ol className="benefit">{benefit.description}</ol>
                    </li>
                  );
                })}
              </div>
            </div>
          )}      
          {!isEmpty(relatedProducts) && (
            <div className={`related-products ${breakpoint}`}>
              <div className="title"> Related Products </div>
              <ViewProductList 
                products={relatedProducts as ProductList[]}
                isUnlocked={true}
              />
            </div>
          )}          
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

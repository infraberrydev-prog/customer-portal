import "./ViewProduct.scss";
import { useEffect, useState } from "react";
import { useBreakpoint } from "utils/global";
import { useMutation, useQuery } from "@tanstack/react-query";
import { IonIcon, IonImg, IonLabel, IonSpinner } from "@ionic/react";
import { arrowBack, checkmarkOutline } from "ionicons/icons";
import { AddBagIcon } from "assets/index";
import { useParams } from "react-router-dom";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useSelectedBrandStore } from "../../Brands/store";
import { MNButton } from "components/MNButton/MNButton";
import { MNInputStepper } from "components/MNInputStepper/MNInputStepper";
import {
  Catalog,
  CatalogsData,
  GetCatalogListParams,
  ProductDetailsData,
  ProductList,
} from "types/Shop/catalog";
import { formatCurrency, isValidImageUrl, parseNumber } from "utils/lib/common";
import { getCatalogList, getProductDetails } from "services/shop/catalog";
import { isEmpty } from "lodash";
import { iApiResponse } from "types/Global/global";
import ViewProductList from "../ViewProductList/ViewProductList";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";
import NoProductImg from "assets/no-product.png";
import { useAuthStore } from "stores/global/auth";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { addToBag, updateProductQuantity } from "services/shop/bag";

const ViewProduct = () => {
  const { authUser } = useAuthStore();
  const { id1, id2 } = useParams();
  const { goTo } = useNavigateAnimation();
  const { relatedProducts } = useSelectedBrandStore();
  const [quantity, setQuantity] = useState(1);
  const [isAddedToBag, setIsAddedToBag] = useState(false);
  const [goToBag, setGoToBag] = useState(false);
  const breakpoint = useBreakpoint();

  const memberExternalId = authUser?.profile?.id || "";
  const memberEmail = authUser?.profile?.personal?.email ?? "";
  const catalogProductId = Number(id2) ?? 0;

  const {
    data: productDetails,
    isFetching: isFetchingProduct,
    isError: isErrorProduct,
    error: errorProduct,
    refetch: refetchProductDetails,
  } = useQuery<iApiResponse<ProductDetailsData>>({
    queryKey: ["GET_PRODUCTS_DETAILS", id1, id2],
    queryFn: () =>
      getProductDetails({
        params: {
          catalogId: id1 || "",
          productId: id2 || "",
          memberExternalId: authUser?.profile.id,
        },
      }),
    retry: 0,
    refetchOnWindowFocus: false,
  });

  const {
    data: brandDetails,
    isFetching: isFetchingBrand,
    isError: isErrorBrand,
    error: errorBrand,
  } = useQuery<iApiResponse<CatalogsData>>({
    queryKey: ["GET_CATALOGS", id1],
    queryFn: () =>
      getCatalogList({
        memberExternalId: authUser?.profile?.id || "",
        catalog_id: Number(id1) ?? 0,
      } as GetCatalogListParams),
    retry: 0,
    refetchOnWindowFocus: false,
  });

  const addToBagMutation = useMutation({
    mutationFn: addToBag,
    onSuccess: (data) => {
      if (data?.total_requested === data?.total_added) {
        setIsAddedToBag(true);
        setTimeout(() => {
          setIsAddedToBag(false);
        }, 3000);
        setGoToBag(true);
        refetchProductDetails();
      } else {
        const errorMessage = data?.skipped[0]?.reason ?? "";
        throw new Error(errorMessage);
      }
    },
  });

  const updateProductInBagMutation = useMutation({
    mutationFn: updateProductQuantity,
    onSuccess: () => {
      setIsAddedToBag(true);
      setTimeout(() => {
        setIsAddedToBag(false);
      }, 3000);
      setGoToBag(true);
      refetchProductDetails();
    },
  });

  useMNDisplayError({
    error: errorProduct || errorBrand || addToBagMutation.error,
    isError:
      isErrorProduct || isErrorBrand || addToBagMutation.error ? true : false,
    showUnexpectedErrorMessage: true,
  });

  const selectedProduct = productDetails?.data?.catalogProduct;
  const productPrice = parseNumber(selectedProduct?.unit_price ?? "0") || 0;
  const productBrand: Catalog =
    brandDetails?.data.catalogs[0] ?? ({} as Catalog);
  if (!isEmpty(productBrand) && !productBrand.isUnlocked) {
    goTo(ROUTES_URL.shop.index);
  }

  const handleRedirectToTransactionDetails = () => {
    goTo(
      ROUTES_URL.shop.transactionDetails.replace(
        ":id",
        productBrand?.id.toString()
      )
    );
  };

  // const relatedProducts = productCatalog?.filter(     // TO DO: Replace with "covered cases" from api response
  //   (product) => product.id !== selectedProduct?.id
  // );

  useEffect(() => {
    setQuantity(1);
    setIsAddedToBag(false);
  }, [id2]);

  useEffect(() => {
    if (!productDetails) return;
    const inBag = productDetails.data.catalogProduct?.inReferralBag;
    if (inBag) {
      const timer = setTimeout(() => setGoToBag(true), 400);
      return () => clearTimeout(timer);
    } else {
      setGoToBag(false);
    }
  }, [productDetails]);

  if (!isFetchingBrand && !isFetchingProduct && isEmpty(selectedProduct)) {
    return <p>No data found</p>;
  }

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
          {isFetchingBrand || isFetchingProduct ? (
            <div className="mn-flex item-center spinner">
              <IonSpinner color="primary" />
            </div>
          ) : (
            <>
              <div
                className={`mn-flex row gap-32 product-wrapper ${breakpoint}`}
              >
                {!isEmpty(selectedProduct?.imageUrl) ? (
                  <div className="product-img-wrapper">
                    <img
                      key={selectedProduct?.id}
                      src={
                        isValidImageUrl(selectedProduct?.imageUrl)
                          ? selectedProduct?.imageUrl
                          : NoProductImg
                      }
                      className="product-img"
                    />
                  </div>
                ) : (
                  <div className="product-img-wrapper">
                    <IonImg src={NoProductImg} className="product-img" />
                  </div>
                )}
                <div className="mn-flex column product-details">
                  <div className="product-info">
                    <div className="product-price">
                      {formatCurrency(String(selectedProduct?.unit_price))}
                    </div>
                    <div className="product-name">{selectedProduct?.name}</div>
                    <div className="product-description">
                      {selectedProduct?.description}
                    </div>
                  </div>
                  {/* TODO: temporarily hide "add to bag" features */}
                  <div
                    className={`mn-flex row product-btn ${breakpoint} ${
                      productPrice <= 0 ? "mn-display-none" : ""
                    }`}
                  >
                    <MNInputStepper value={quantity} onChange={setQuantity} />
                    {isAddedToBag ? (
                      <MNButton
                        className="added-bag-btn"
                        fill="outline"
                        disabled
                      >
                        <div className="mn-flex row gap-8 item-center add-bag">
                          <IonIcon src={checkmarkOutline} />
                          Added to bag
                        </div>
                      </MNButton>
                    ) : (
                      <MNButton
                        className="add-bag-btn"
                        fill="solid"
                        color="primary"
                        onClick={() => {
                          if (
                            productDetails?.data.catalogProduct?.inReferralBag
                          ) {
                            updateProductInBagMutation.mutate({
                              member_external_id: memberExternalId,
                              catalog_product_id: catalogProductId,
                              quantity:
                                (productDetails?.data?.catalogProduct
                                  ?.referralBagQuantity || 0) + quantity,
                            });
                          } else {
                            addToBagMutation.mutate({
                              member_external_id: memberExternalId,
                              products: [
                                {
                                  catalog_product_id: catalogProductId,
                                  quantity: quantity,
                                },
                              ],
                              created_by: memberEmail,
                            });
                          }
                        }}
                        disabled={addToBagMutation.isPending}
                      >
                        <IonSpinner
                          name="circular"
                          className={
                            !addToBagMutation.isPending ? "mn-display-none" : ""
                          }
                        />
                        <div
                          className={`mn-flex row gap-8 item-center add-bag ${
                            addToBagMutation.isPending
                              ? "mn-visibility-hidden"
                              : ""
                          }`}
                        >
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
                    type={"related"}
                  />
                </div>
              )}
            </>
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

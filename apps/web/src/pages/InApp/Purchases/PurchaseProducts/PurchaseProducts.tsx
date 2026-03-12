import "./PurchaseProducts.scss";
import { ReactNode, useEffect } from "react";
import { IonLabel, IonSpinner } from "@ionic/react";
import { NoSearchResult } from "assets/index";
import { isEmpty } from "lodash";
import { queryClient } from "routes/RouterQuery";
import { useAuthStore } from "stores/global/auth";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { usePurchaseProductList } from "./hooks/usePurchaseProductList";
import { QUERY_KEY } from "services/purchases/purchase";
import ROUTES_URL from "routes/constants/routes";
import MNStatusBadge from "components/MNStatusBadge/MNStatusBadge";
import NoProductImg from "assets/no-product.png";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
import MNImage from "components/MNImage/MNImage";
import MNPagination from "components/MNPagination/MNPagination";

const PurchasedProducts = ({ 
  status,
  activateButton,
  data,
}: { 
  status: string,
  activateButton: ReactNode,
  data?: (hasData: boolean) => void;
}) => {
  const breakpoint = useBreakpoint();
  const displayPerPage = breakpoint !== "laptop" ? 5 : 10;
  const { goTo } = useNavigateAnimation();
  const { authUser } = useAuthStore();
  const {
    page,
    handleSetTotalPages,
    totalPages,
    totalRows,
    // handleSetPage,
    handleSetTotalRows,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();
    
  const {
    purchaseListData, 
    isFetchingPurchaseList
  } = usePurchaseProductList({
    memberId: authUser?.profile.id ?? "",
    status: status,
    page: page,
    displayPerPage: displayPerPage,
  });

  useEffect(() => {
    if (purchaseListData?.meta) {
      handleSetTotalPages(purchaseListData.meta.totalPages);
      handleSetTotalRows(purchaseListData.meta.totalNumber);
    }
  }, [purchaseListData]);

  useEffect(() => {
    if (!isFetchingPurchaseList && purchaseListData && status === "active") {
      data?.(!!purchaseListData.data?.length);
    }
  }, [purchaseListData, isFetchingPurchaseList, status]);

  const renderPagination = (
    <MNPagination
      totalRows={totalRows}
      currentPage={page ?? 1}
      totalPages={totalPages || 1}
      onNextPage={handleNextPage}
      onPrevPage={handlePrevPage}
      onPageClick={handPageClick}
      displayPerPage={displayPerPage}
    />
  );
  
  return (
    <div className={`purchased-products-page ${breakpoint}`}>
      {isFetchingPurchaseList ? (
        <div className="mn-flex item-center spinner">
          <IonSpinner color="primary" />
        </div>
      ): (
        <div className="mn-flex column gap-24">
          {(status === "active") && 
           (breakpoint !== "laptop") &&
           !isEmpty(purchaseListData?.data) &&
           (activateButton)}
          {!isEmpty(purchaseListData?.data) ? (
            <>
            <div className="mn-flex column purchased-products-ctnr">
              {purchaseListData?.data.map((purchase) => (
                <div
                  className={`mn-flex row gap-16 purchased-products-body item-center ${breakpoint}`}
                  key={purchase.purchaseId}
                  onClick={() => {
                    if (purchase.isNew) {
                      queryClient.invalidateQueries({
                        queryKey: [QUERY_KEY.getPurchaseList],
                        exact: false,
                        refetchType: "none",
                      });
                    }
                    goTo(
                      ROUTES_URL.purchases.viewPurchase.replace(
                        ":id",
                        String(purchase.purchaseId)
                      )
                    );                    
                  }}
                >
                  <div className="product-img">
                    <MNImage 
                      src={purchase.productImg} 
                      fallbackSrc={NoProductImg} 
                      loadingHeight={"100%"}
                      height={"auto"}
                    />
                  </div>
                  <div className={`mn-flex column product-details ${breakpoint}`}>
                    <div className="mn-flex row">
                      <div className="brand-name">{purchase.catalogName}</div>
                      {purchase.isNew && isEmpty(purchase.viewedAt) && (
                        <IonLabel className="product-new-label"> New </IonLabel>
                      )}
                    </div>                    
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
            <div className="pagination-wrapper">
            {renderPagination}
          </div>
          </>
          ):(
            <>
              <MNNoResultsAvailable
                icon={<NoSearchResult />}
                text={status === "active" ? "No active products" : "No expired products"}
                addButton={status === "active" && activateButton}
              />
              
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PurchasedProducts;

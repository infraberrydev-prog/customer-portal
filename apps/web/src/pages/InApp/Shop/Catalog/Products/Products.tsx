import "./Products.scss";
import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useBreakpoint } from "utils/global";
import {
  IonIcon,
  IonImg,
  IonLabel,
  IonSearchbar,
  IonSpinner,
} from "@ionic/react";
import { arrowBack } from "ionicons/icons";
import { LockedShopIcon, NoSearchResult, ProductsIcon } from "assets/index";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useReferralsStore } from "../../store";
import { useDebouncedValue } from "utils/hooks/useDebouncedValue";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { MNButton } from "components/MNButton/MNButton";
import {
  GetProductListParams,
  ProductList,
  ProductListData,
  ProductPriceRange,
} from "types/Shop/catalog";
import {
  allowAlphaNumericWithSymbols,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import { iApiResponse } from "types/Global/global";
import { getProductList } from "services/shop/catalog";
import { DEFAULT_MAX } from "utils/lib/validations";
import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNDataTableFilterV2, {
  iFilterForm,
} from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import TrainingCard from "./TrainingCard/TrainingCard";
import ViewProductList from "./ViewProductList/ViewProductList";
import defaultLogo from "assets/card-logo-default.svg";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
import { useSelectedBrandStore } from "../Brands/store";

// const coveredCase = [
//   {
//     categoryFilterLabel: "Covered Case",
//     categoriesCheck: [
//       {
//         label: `Accident`,
//         name: "accident",
//         className: "ion-no-padding ion-no-margin",
//       },
//       {
//         label: `Consultation`,
//         name: "consultation",
//         className: "ion-no-padding ion-no-margin",
//       },
//       {
//         label: `Diagnostic & Labratory Procedures`,
//         name: "diagnostic",
//         className: "ion-no-padding ion-no-margin",
//       },
//       {
//         label: `Maternity`,
//         name: "maternity",
//         className: "ion-no-padding ion-no-margin",
//       },
//       {
//         label: `Bacterial / Viral Illness`,
//         name: "illness",
//         className: "ion-no-padding ion-no-margin",
//       },
//     ],
//   },
// ];

const price = [
  {
    categoryFilterLabel: "Price",
    categoriesCheck: [
      {
        label: `Less than Php 1,000.00`,
        value: "lt_1000",
        name: "lt_1000",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Php 1,000.00 to Php 5,000.00`,
        value: "1000_5000",
        name: "1000_5000",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Php 5,001.00 and Above`,
        value: "gte_5001",
        name: "gte_5001",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
];

const sortProducts = [
  { label: "Name A - Z", value: "a-z" },
  { label: "Name Z - A", value: "z-a" },
  { label: "Price Low - High", value: "low-high" },
  { label: "Price High - Low", value: "high-low" },
];

const Products = () => {
  const { authUser } = useAuthStore();
  const { id } = useParams();
  const { handleSetSearchValue, searchValue } = useMNTableUtil();
  const { handleSetPage } = useMNPagination();
  const { setProductCatalog } = useReferralsStore();
  const { selectedBrand, setSelectedProductList, cleanUpBrandStore } = useSelectedBrandStore();
  const { goTo } = useNavigateAnimation();
  const [filterData, setFilterData] = useState<iFilterForm | null>(null);
  const [sortValue, setSortValue] = useState<string | null>(null);
  const [productPrice, setProductPrice] = useState<
    ProductPriceRange | undefined
  >(undefined);
  const breakpoint = useBreakpoint();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const debouncedSearch = useDebouncedValue(searchValue, 500);
  const isActive = selectedBrand?.isUnlocked;
  const location = useLocation();

  const handleSearch = (value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      handleSetPage(1);
      handleSetSearchValue(value ?? "");
    }, 500);
  };

  const handleFilterSubmitted = (data: iFilterForm | null) => {
    if (!data) {
      setFilterData(null);
      setProductPrice(undefined);
      return;
    }

    const keys = data.selectedKeys ?? [];
    keys.includes("lt_1000") &&
    !keys.includes("1000_5000") &&
    !keys.includes("gte_5001")
      ? setProductPrice("lt_1000")
      : keys.includes("1000_5000") && !keys.includes("gte_5001")
      ? setProductPrice("1000_5000")
      : keys.includes("gte_5001")
      ? setProductPrice("gte_5001")
      : setProductPrice(undefined);

    setFilterData(data);
  };

  const buildParams = () => {
    const isUnlocked = selectedBrand?.isUnlocked ?? false;
    const params: GetProductListParams = {
      catalogId: Number(id),
      memberExternalId: isUnlocked ? authUser?.profile.id || "" : undefined,
      productName: debouncedSearch,
      priceRange: productPrice || "",
    };

    if (sortValue === "a-z" || sortValue === "z-a") {
      params.sortBy = "name";
      params.sortOrder = sortValue === "a-z" ? "ASC" : "DESC";
    } else if (sortValue === "low-high" || sortValue === "high-low") {
      params.sortBy = "unit_price";
      params.sortOrder = sortValue === "low-high" ? "ASC" : "DESC";
    }

    return params;
  };

  const { data: productListResponse, isFetching } = useQuery<
    iApiResponse<ProductListData>
  >({
    queryKey: [
      "GET_PRODUCTS",
      debouncedSearch,
      filterData,
      productPrice,
      sortValue,
    ],
    queryFn: () =>
      getProductList({
        params: buildParams(),
      }),
    retry: 0,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (productListResponse?.data?.catalogProducts) {
      setProductCatalog(productListResponse.data.catalogProducts);
      setSelectedProductList(productListResponse.data.catalogProducts);
    }
  }, [productListResponse]);

  const productList = productListResponse?.data.catalogProducts ?? [];
  const hasResults = productList.length > 0;

  const renderBrand = (
    <div className={`brand-container ${breakpoint}`}>
      <div className={`mn-flex column brand-details ${breakpoint}`}>
        <div className="mn-flex between brand-name-status">
          <div className={`brand-name ${breakpoint}`}>
            {selectedBrand?.name}
          </div>
          <div
            className={`mn-status-container 
        ${!selectedBrand?.isUnlocked ? "deactivated" : "active"}
        brand`}
          >
            {!selectedBrand?.isUnlocked && <IonImg src={LockedShopIcon} />}
            {!selectedBrand?.isUnlocked ? "Locked" : "Active"}
          </div>
        </div>
        <div className={`brand-subtext ${breakpoint}`}>
          {isActive
            ? "You’ve completed the training! The catalog is now active."
            : "Complete your training to get your shop code and start referring."}
        </div>
      </div>
    </div>
  );

  const renderSearchBar = (
    <IonSearchbar
      placeholder={"Search"}
      className={`mn-search-input ${breakpoint}`}
      onKeyDown={allowAlphaNumericWithSymbols}
      onPaste={handlePasteAlphaNumericWithSymbols}
      onIonInput={({ detail: { value } }) => handleSearch(value ?? "")}
      value={searchValue}
      maxlength={DEFAULT_MAX}
    />
  );

  const renderFilter = (
    <MNDataTableFilterV2
      // topChkBoxList={coveredCase}
      sortOptions={sortProducts}
      bottomChkBoxList={price}
      hideDateRange={true}
      onFilterSubmitted={handleFilterSubmitted}
      onResetFilter={() => {
        setFilterData(null);
        setProductPrice(undefined);
      }}
      handleSelectedSort={setSortValue}
      isFormatted
    />
  );

  useEffect(() => {
    return () => {
      if (!location.pathname.startsWith("/shop/brand")) {
        cleanUpBrandStore();
      }
    };
  }, [location.pathname]);

  return (
    <MNPageNavAnimation>
      <div className="products-list">
        <div className="products-list-header">
          <IonLabel
            className="mm-shop-products-back-btn"
            onClick={() => {
              goTo(ROUTES_URL.shop.index);
            }}
          >
            <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
            Back
          </IonLabel>
          {isActive && (
            <MNButton
              className="bag"
              fill="outline"
              size="medium"
              onClick={() => {
                goTo(ROUTES_URL.shop.bag);
              }}
            >
              <ProductsIcon />
            </MNButton>
          )}
        </div>
        <div className="products-list-container">
          <div className={`mn-flex column products-list-cntr ${breakpoint}`}>
            {!selectedBrand?.isUnlocked ? (
              productList[0]?.bannerLink ? (
                <TrainingCard logo={productList[0]?.bannerLink} />
              ) : (
                <TrainingCard logo={defaultLogo} />
              )
            ) : (
              <></>
            )}
            {renderBrand}
            <div
              className={`mn-flex column products-list-wrapper ${breakpoint}`}
            >
              <div
                className={`mn-flex row products-search-filter ${breakpoint}`}
              >
                {renderSearchBar}
                {renderFilter}
              </div>
              {isFetching ? (
                <div className="mn-flex item-center spinner">
                  <IonSpinner color="primary" />
                </div>
              ) : hasResults ? (
                <ViewProductList
                  products={productList as ProductList[]}
                  isUnlocked={selectedBrand.isUnlocked}
                />
              ) : (
                <div className="brands-no-results">
                  <MNNoResultsAvailable
                    icon={<NoSearchResult />}
                    text="No results found."
                    description="Please adjust your search criteria and filters, then try again."
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Products;

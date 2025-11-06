import "./Products.scss";
import { useEffect, useRef/*, useState*/ } from "react";
import { useBreakpoint } from "utils/global";
import { IonIcon, IonImg, IonLabel, IonSearchbar } from "@ionic/react";
import { arrowBack } from "ionicons/icons";
import { LockedShopIcon, ProductsIcon } from "assets/index";
import { useParams } from "react-router-dom";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useReferralsStore } from "../../store";
import { MNButton } from "components/MNButton/MNButton";
import {
  allowAlphaNumericWithSymbols,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import { DEFAULT_MAX } from "utils/lib/validations";
import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNDataTableFilterV2/*, { iFilterForm }*/ from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import TrainingCard from "./TrainingCard/TrainingCard";
import ProductList, { BrandDetails } from "./ProductList/ProductList";
// import { useAuthStore } from "stores/global/auth";
// import { GetProductListParams } from "types/Shop/catalog";

const coveredCase = [
  {
    categoryFilterLabel: "Covered Case",
    categoriesCheck: [
      {
        label: `Accident`,
        name: "accident",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Consultation`,
        name: "consultation",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Diagnostic & Labratory Procedures`,
        name: "diagnostic",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Maternity`,
        name: "maternity",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Bacterial / Viral Illness`,
        name: "illness",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
];

const price = [
  {
    categoryFilterLabel: "Price",
    categoriesCheck: [
      {
        label: `Less than Php 1,000.00`,
        name: "lowest",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Php 1,000.00 to Php 5,000.00`,
        name: "middle",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Php 5,001.00 and Above`,
        name: "highest",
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
  const breakpoint = useBreakpoint();
  const { id } = useParams();
  const { goTo } = useNavigateAnimation();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const { handleSetSearchValue, searchValue } = useMNTableUtil();
  const {
    // page,
    // handleSetTotalPages,
    // totalPages,
    // totalRows,
    handleSetPage,
    // handleSetTotalRows,
    // handPageClick,
    // handleNextPage,
    // handlePrevPage,
  } = useMNPagination();
  const { updatedBrandsList, setUpdatedBrandsList, isUnlocked } =
    useReferralsStore();
  const selectedBrand = updatedBrandsList.find(
    (brand) => brand.name.toLowerCase() === id?.toLowerCase()
  );
  const isActive = selectedBrand?.status === "active";

  useEffect(() => {
    if (isUnlocked && selectedBrand && selectedBrand.status !== "active") {
      const updatedList = updatedBrandsList.map((brand) =>
        brand.name.toLowerCase() === selectedBrand.name.toLowerCase()
          ? { ...brand, status: "active" }
          : brand
      );

      setUpdatedBrandsList(updatedList);
    }
  }, [isUnlocked, selectedBrand, setUpdatedBrandsList]);

  // const filteredProducts = brandsList.filter((brand) =>
  //   brand.name.toLowerCase().includes(searchValue.toLowerCase())
  // );
  // const hasResults = filteredProducts.length > 0;

  const handleSearch = (value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      handleSetPage(1);
      handleSetSearchValue(value ?? "");
    }, 500); // 500ms delay
  };

  // const [filterData, setFilterData] = useState<iFilterForm | null>(null);
  // const [sortValue, setSortValue] = useState<string | null>(null);
  // const { authUser } = useAuthStore();

  // const buildParams = () => {
  //   const params: GetProductListParams = {
  //     catalogId: number;
  // memberExternalId?: string;
  // sortBy?: string;
  // sortOrder?: string;
  // productId?: string;
  // productName?: string;
  // coveredCaseIds?: string;
  // priceRange?: string;
  //     name: debouncedSearch,
  //     memberExternalId: authUser?.profile?.id || "",
  //     locked: (filterData?.locked === "true"
  //       ? true
  //       : filterData?.locked === "false"
  //       ? false
  //       : filterData?.locked) as boolean | undefined,
  //   };

  //   if (sortValue === "a-z" || sortValue === "z-a") {
  //     params.sortBy = "name";
  //     params.sortOrder = sortValue === "a-z" ? "ASC" : "DESC";
  //   }

  //   return params;
  // };
  // const handleFilterSubmitted = (data: iFilterForm | null) => {
  //   if (!data) {
  //     setFilterData(null);
  //     return;
  //   }

  //   const keys = data.selectedKeys ?? [];
  //   const locked =
  //     keys.includes("active") && keys.includes("locked")
  //       ? undefined
  //       : keys.includes("locked")
  //       ? true
  //       : keys.includes("active")
  //       ? false
  //       : undefined;

  //   setFilterData({ ...data, locked } as unknown as iFilterForm);
  // };

  // const { data: catalogsResponse, isFetching } = useQuery<
  //   iApiResponse<CatalogsData>
  // >({
  //   queryKey: ["GET_CATALOGS", debouncedSearch, filterData, sortValue],
  //   queryFn: () =>
  //     getCatalogList({
  //       ...buildParams(),
  //     }),
  //   retry: 0,
  //   refetchOnWindowFocus: false,
  // });

  // const catalogs = catalogsResponse?.data.catalogs ?? [];
  // const hasResults = catalogs.length > 0;

  const renderBrand = (
    <div className={`brand-container ${breakpoint}`}>
      <div className={`mn-flex column brand-details ${breakpoint}`}>
        <div className="mn-flex between brand-name-status">
          <div className={`brand-name ${breakpoint}`}>
            {selectedBrand?.name}
          </div>
          <div
            className={`mn-status-container 
        ${
          selectedBrand?.status === "locked"
            ? "deactivated"
            : selectedBrand?.status
        }
        brand`}
          >
            {selectedBrand?.status === "locked" && (
              <IonImg src={LockedShopIcon} />
            )}
            {selectedBrand?.status}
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
      topChkBoxList={coveredCase}
      sortOptions={sortProducts}
      bottomChkBoxList={price}
      hideDateRange={true}
      onFilterSubmitted={
        (/*filters*/) => {
          // setSelectedFilters?.(filters);
          handleSetPage(1);
        }
      }
      handleSelectedSort={
        (/*sortOption*/) => {
          // setSelectedSort(sortOption);
          handleSetPage(1);
        }
      }
      // onResetFilter={() => {setSelectedFilters(null);}}
      isFormatted
    />
  );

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
          <div className="mn-flex column products-list-cntr">
            {selectedBrand?.status !== "active" && (
              <TrainingCard logo={selectedBrand?.logo || ""} />
            )}
            {renderBrand}
            <div className={`mn-flex row products-search-filter ${breakpoint}`}>
              {renderSearchBar}
              {renderFilter}
            </div>
            <ProductList products={selectedBrand as BrandDetails} />
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Products;

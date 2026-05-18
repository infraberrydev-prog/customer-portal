import "./Catalog.scss";
import { useEffect, useMemo, useState } from "react";
import { IonSearchbar, IonSpinner } from "@ionic/react";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { DEFAULT_MAX } from "utils/lib/validations";
import MNDataTableFilterV2, {
  iCategoryType,
  iFilterForm,
} from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { useBreakpoint } from "utils/global";
import Brands from "./Brands/Brands";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
import { NoSearchResult } from "assets/index";
import {
  allowAlphaNumericWithSymbols,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import {
  CatalogsData,
  CatalogStatus,
  GetCatalogListParams,
} from "types/Shop/catalog";
import { useQuery } from "@tanstack/react-query";
import { getCatalogList } from "services/shop/catalog";
import { iApiResponse } from "types/Global/global";
import { useDebouncedValue } from "utils/hooks/useDebouncedValue";
import { useAuthStore } from "stores/global/auth";
import { useLocation } from "react-router-dom";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { useReferralsStore } from "../store";
import { useSelectedBrandStore } from "./Brands/store";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { isEmpty } from "lodash";

const statusType = [
  {
    categoryFilterLabel: "Status",
    categoriesCheck: [
      {
        label: `Active`,
        name: "active",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Locked`,
        name: "locked",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
] as iCategoryType[];

const sortAlpha = [
  { label: "Alphabetical A-Z", value: "a-z" },
  { label: "Alphabetical Z-A", value: "z-a" },
];

const Catalog = () => {
  const { authUser } = useAuthStore();
  const { searchValue, handleSetSearchValue } = useMNTableUtil();
  const { setHasUnlockedBrands, hasUnlockedBrands } = useReferralsStore();
  const { cleanUpProductList } = useSelectedBrandStore();
  const { setDefaultCatalog, defaultCatalog } = useReferralsStore();
  const { validSubDomain, hostNamePrefix } = useSubdomainValidator();

  const breakpoint = useBreakpoint();
  const debouncedSearch = useDebouncedValue(searchValue, 500);
  const location = useLocation();

  const [filterData, setFilterData] = useState<iFilterForm | null>(null);
  const [sortValue, setSortValue] = useState<string | null>(null);
  const [lockedValue, setLockedValue] = useState<CatalogStatus | undefined>(
    undefined
  );

  const buildParams = () => {
    const params: GetCatalogListParams = {
      name: debouncedSearch,
      memberExternalId: authUser?.profile?.id || "",
    };

    if (lockedValue) {
      params.locked = lockedValue === "locked";
    }

    if (sortValue === "a-z" || sortValue === "z-a") {
      params.sortBy = "name";
      params.sortOrder = sortValue === "a-z" ? "ASC" : "DESC";
    }

    if (validSubDomain) {
      params.url_hostname_origin = hostNamePrefix;
    }

    return params;
  };

  const handleFilterSubmitted = (data: iFilterForm | null) => {
    if (!data) {
      setFilterData(null);
      setLockedValue(undefined);
      return;
    }

    const keys = data.selectedKeys ?? [];
    keys.includes("active") && !keys.includes("locked")
      ? setLockedValue("active")
      : keys.includes("locked") && !keys.includes("active")
      ? setLockedValue("locked")
      : setLockedValue(undefined);

    setFilterData(data);
  };

  const {
    data: catalogsResponse,
    isFetching,
    isError,
    error,
  } = useQuery<iApiResponse<CatalogsData>>({
    queryKey: ["GET_CATALOGS", debouncedSearch, filterData, sortValue],
    queryFn: () =>
      getCatalogList({
        ...buildParams(),
      }),
    retry: 0,
    refetchOnWindowFocus: false,
  });

  useMNDisplayError({
    error: error,
    isError: isError,
    showUnexpectedErrorMessage: true,
  });

  const catalogs = useMemo(
    () => catalogsResponse?.data.catalogs ?? [],
    [catalogsResponse?.data.catalogs]
  );
  const firstUnlockedCatalog = catalogs.find((catalog) => catalog.isUnlocked);
  const hasResults = catalogs.length > 0;

  useEffect(() => {
    if (catalogs.length > 0 && firstUnlockedCatalog !== defaultCatalog) {
      const tempDefaultCatalog = isEmpty(firstUnlockedCatalog)
        ? catalogs[0]
        : firstUnlockedCatalog;
      setDefaultCatalog(tempDefaultCatalog);
    }
  }, [catalogs, defaultCatalog, setDefaultCatalog]);

  useEffect(() => {
    const hasUnlocked = catalogs.some((brand) => brand.isUnlocked);
    if (hasUnlockedBrands !== hasUnlocked) {
      setHasUnlockedBrands(hasUnlocked);
    }
  }, [catalogs, hasUnlockedBrands, setHasUnlockedBrands]);

  useEffect(() => {
    return () => {
      if (!location.pathname.startsWith("/shop")) {
        cleanUpProductList();
      }
    };
  }, [location.pathname]);

  return (
    <div className={`catalog-page`}>
      <div className="mn-flex column gap-24">
        <div className={`mn-flex catalog-search-filter ${breakpoint}`}>
          <IonSearchbar
            placeholder="Search"
            className={`mn-search-input ${breakpoint}`}
            onIonInput={({ detail: { value } }) =>
              handleSetSearchValue(value ?? "")
            }
            value={searchValue}
            maxlength={DEFAULT_MAX}
            onKeyDown={allowAlphaNumericWithSymbols}
            onPaste={handlePasteAlphaNumericWithSymbols}
          />
          <MNDataTableFilterV2
            topChkBoxList={statusType}
            sortOptions={sortAlpha}
            onFilterSubmitted={handleFilterSubmitted}
            handleSelectedSort={setSortValue}
            onResetFilter={() => {
              setFilterData(null);
              setLockedValue(undefined);
            }}
            hideDateRange
            isFormatted
            underSwiper
          />
        </div>

        {isFetching ? (
          <div className="mn-flex item-center spinner">
            <IonSpinner color="primary" />
          </div>
        ) : hasResults ? (
          <Brands data={catalogs} />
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
  );
};

export default Catalog;

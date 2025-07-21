import { IonLabel, IonSearchbar } from "@ionic/react";
import {
  LoaRequestIcon,
  LoaRequestIconDisabled,
  NoLoaFound,
  NoResultsLoaReimbursement,
  // NoResultsLoaReimbursement,
} from "assets/index";
import { MNButton } from "components/MNButton/MNButton";
// import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useBreakpoint } from "utils/global";
import { useMNPagination } from "utils/hooks/useMNPagination";
import {
  DEFAULT_MAX,
  DEFAULT_REGEX_SEARCH_VALIDATION,
} from "utils/lib/validations";
import "./LoaTable.scss";
// import MNDataTable from "components/Table/MNDataTable/MNDataTable";
// import { ViewLoaColumns } from "./Columns";
// import { useEffect } from "react";
import { iLoaList } from "types/Loa/Loa";
import MNPagination from "components/MNPagination/MNPagination";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import MNDataTableFilterV2 from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import { ViewLoaColumns } from "./Columns";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import {
  allowAlphaNumericWithSymbols,
  formatToTitleCase,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import { useEffect, useMemo, useRef } from "react";
import { useAuthStore } from "stores/global/auth";
import { useLoaTableStore } from "./LoaTableStore";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import { useQuery } from "@tanstack/react-query";
import { getLoaList } from "services/loa-reimbursement/loaRequest";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
// import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";

const coverageType = [
  {
    categoryFilterLabel: "Coverage Type",
    categoriesCheck: [
      {
        label: `Procedure`,
        name: "procedure",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Consultation`,
        name: "consultation",
        className: "ion-no-padding ion-no-margin",
      },
      // {
      //   label: `Maternity`,
      //   name: "maternity",
      //   className: "ion-no-padding ion-no-margin",
      // },
    ],
  },
] as iCategoryType[];

const statusType = [
  {
    categoryFilterLabel: "Status",
    categoriesCheck: [
      {
        label: `Approved`,
        name: "approved",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Submitted`,
        name: "submitted",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Declined`,
        name: "declined",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
] as iCategoryType[];

const LoaTable = () => {
  const { 
    dataTable, 
    handleSetTableData, 
    handleSetSearchValue, 
    searchValue 
  } = useMNTableUtil();
  const {
    page,
    handleSetTotalPages,
    totalPages,
    totalRows,
    handleSetPage,
    handleSetTotalRows,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { goTo } = useNavigateAnimation();
  const { authUser, userAllowedUrls } = useAuthStore();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const { 
    setSelectedFilters, 
    setSelectedSort, 
    selectedSort, 
    selectedFilters,
    setRequestedForId,
  } = useLoaTableStore();

  const renderNoData = (
    <>
      <div className="mn-flex gap-8 column loa-no-data">
        <MNNoDataAvailable icon={<NoLoaFound />} text="No LOA request available." />
      </div>
    </>
  );

  const renderNoResults = (
    <>
      <div className="mn-flex gap-8 column loa-no-data">
        <MNNoResultsAvailable
          icon={<NoResultsLoaReimbursement />}
          text="No results found."
          description="Please adjust your search criteria and filters, then try again."
          isLoaReimbursement={true}
        />
      </div>
    </>
  );

  //todo: check reimbursement handlebuttonclick for logic once api is avialable
  const handleButtonClick = (loa: iLoaList) => {
    goTo(ROUTES_URL.loa.viewDetails.replace(":id", loa.loaId.toString()));
  };

  const filter = useMemo(() => {
    const splitAndFilter = (value: string | undefined) => {
      if (!value) return [];
      const split = value.split(",");
      return split.filter((item) => item.trim() !== "");
    };

    return {
      externalId: authUser?.profile?.id || "",
      //externalId: "GXwEOgHlB9",
      searchValue,
      pageNumber: page,
      displayPerPage: isMobile ? 5 : 10,
      orderBy: selectedSort || "desc",
      status: splitAndFilter(selectedFilters?.statusTypes),
      claimType: splitAndFilter(selectedFilters?.claimTypes),
      dateFrom: selectedFilters?.dateFrom
        ? dayjs(selectedFilters?.dateFrom).format("YYYY-MM-DD").toUpperCase()
        : undefined,
      dateTo: selectedFilters?.dateTo
        ? dayjs(selectedFilters?.dateTo).format("YYYY-MM-DD").toUpperCase()
        : undefined,
    };
  }, [searchValue, selectedFilters, page, selectedSort]);

  const hasFilterItems =
    !isEmpty(searchValue) || selectedFilters || selectedSort;

  const {
    isLoading,
    isRefetching,
    isError,
    error,
    data: loaData,
  } = useQuery({
    queryKey: ["GET_LOA_LIST", page, filter],
    queryFn: async () => {
      if (
        !!filter.searchValue &&
        !DEFAULT_REGEX_SEARCH_VALIDATION.test(filter.searchValue ?? "")
      ) {
        // console.log("Search validation failed, returning null");
        return null;
      }
      const fetchData = await getLoaList({ ...filter });
console.log("fetchdata: ", fetchData);
      if (fetchData) {
        handleSetTotalPages(fetchData.meta.totalPages);
        handleSetTotalRows(fetchData.meta.totalNumber);
        handleSetTableData(fetchData.data as []);
        return fetchData.data;
      } else {
        handleSetTableData([]);
        return null;
      }
    },
    retry: 0,
  });

  useMNDisplayError({
    isError,
    error,
    callBackFn: () => {
      handleSetTableData([]);
    },
  });

  const handleSearch = (value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      handleSetPage(1);
      handleSetSearchValue(value ?? "");
    }, 500); // 500ms delay
  };

  const handleResetFilter = () => {
    setSelectedFilters(null);
  };

  const hasData = !isMobile
    ? dataTable?.length > 0 && !isLoading
    : Array.isArray(loaData) && loaData.length > 0;

  useEffect(() => {
    return () => {
      handleResetFilter();
      setSelectedSort(null);
    };
  }, []);

  const searchbar = (
    <IonSearchbar
      placeholder="Search Member Name"
      className={`mn-search-input at-search-input ${breakpoint}`}
      value={searchValue}
      maxlength={DEFAULT_MAX}
      onKeyDown={allowAlphaNumericWithSymbols}
      onPaste={handlePasteAlphaNumericWithSymbols}
      onIonInput={({ detail: { value } }) => handleSearch(value ?? "")}
    />
  );

  const filterComponent = (
    <MNDataTableFilterV2
      topChkBoxList={coverageType}
      bottomChkBoxList={statusType}
      hideDateRange
      onFilterSubmitted={(filters) => {
        // console.log(filters, "testFilters");
        setSelectedFilters?.(filters);
        handleSetPage(1);
      }}
      handleSelectedSort={(sortOption) => {
        setSelectedSort(sortOption);
        handleSetPage(1);
      }}
      onResetFilter={handleResetFilter}
    />
  );

  const isRequestBtnDisabled = !userAllowedUrls.includes(
    ROUTES_URL.loa.request
  );
  const requestBtnIconClass = "loa-request-icon";
  const requestButton = (
    <MNButton
      className={`loa-button ${breakpoint}`}
      onClick={() => goTo(ROUTES_URL.loa.request)}
      disabled={isRequestBtnDisabled}
    >
      {isRequestBtnDisabled ? (
        <LoaRequestIconDisabled className={requestBtnIconClass} />
      ) : (
        <LoaRequestIcon className={requestBtnIconClass} />
      )}
      Request LOA
    </MNButton>
  );

  const pagination = (
    <MNPagination
      totalRows={totalRows}
      currentPage={page ?? 1}
      totalPages={totalPages || 1}
      onNextPage={handleNextPage}
      onPrevPage={handlePrevPage}
      onPageClick={handPageClick}
      displayPerPage={filter.displayPerPage}
    />
  );

  const renderTable = (
    <>
      <div
        className={
          isMobile
            ? "mm-loa-search mn-flex row item-center between gap-8"
            : "mm-loa-search mn-flex item-center between"
        }
      >
        {isMobile ? (
          <>
            {searchbar}
            {filterComponent}
            {requestButton}
          </>
        ) : (
          <>
            <div className="mm-loa-search-left mn-flex row">
              {searchbar}
              {filterComponent}
            </div>
            {requestButton}
          </>
        )}
      </div>
      {hasData || isLoading || isRefetching ? (
        isMobile ? (
          <div className="mn-flex gap-16 column">
            {loaData?.map((loa, index) => (
              <MNButton
                key={index}
                className="mm-loa-view-button"
                fill="outline"
                onClick={() => {
                  console.log("click click");
                  console.log("loa: ", loa);
                  setRequestedForId(loa.requestedFor);
                  handleButtonClick(loa);
                }}
              >
                <div className="mn-flex column button-content-wrapper align-left ellipsis">
                  <IonLabel className="mn-text no-weight-16 bold">
                    {`${loa.coverageType} ${
                      loa.loaNumber !== "-"
                        ? `#${loa.loaNumber}`
                        : loa.loaNumber
                    }`}
                  </IonLabel>
                  <div className="mn-flex center-details between item-center gap-4">
                    <div className="label-name">
                      <IonLabel className="medium mn-key-text-no-weight">
                        {formatToTitleCase(loa.memberName)}
                      </IonLabel>
                    </div>
                    <IonLabel
                      className={`mn-status-container ${
                        loa.status?.toLowerCase() === "for approval"
                          ? "submitted"
                          : loa.status?.toLowerCase() || "-"
                      }`}
                    >
                      {loa.status?.toLowerCase() === "for approval"
                        ? "submitted"
                        : loa.status?.toLowerCase() || "-"}
                    </IonLabel>
                  </div>
                  <IonLabel className="medium mn-key-text-no-weight">
                    {loa.accountType}
                  </IonLabel>
                  <IonLabel className="medium mn-key-text-no-weight">
                    {dayjs(loa.dateOfRequest)
                      .format("DD-MMM-YYYY")
                      .toUpperCase()}
                  </IonLabel>
                </div>
              </MNButton>
            ))}
            {pagination}
          </div>
        ) : (
          <>
            <MNDataTable columns={ViewLoaColumns} data={dataTable} />
            {pagination}
          </>
        )
      ) : hasFilterItems ? (
        renderNoResults
      ) : (
        renderNoData
      )}
    </>
  );

  return (
    <div className={`mm-view-loa mn-flex column gap-16 ${breakpoint} `}>
      <IonLabel className="custom-form-name mn-font-m bold">
        List of LOAs
      </IonLabel>
      {renderTable}
    </div>
  );
};

export default LoaTable;

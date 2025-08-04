import { IonLabel, IonSearchbar, IonSpinner } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
// import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useBreakpoint } from "utils/global";
import { useMNPagination } from "utils/hooks/useMNPagination";
import {
  DEFAULT_MAX,
  DEFAULT_REGEX_SEARCH_VALIDATION,
} from "utils/lib/validations";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import { ReimbursementViewColumns } from "./Columns";
// import { useEffect } from "react";
import MNPagination from "components/MNPagination/MNPagination";
import { iReimbursementList } from "types/Reimbursement/Reimbursement";
import "./ReimbursementTable.scss";
// import { useNavigate } from "react-router-dom";
import ROUTES_URL from "routes/constants/routes";
import {
  RequestReimbursementIcon,
  NoResultsLoaReimbursement,
  NoLoaFound,
  RequestReimbursementIconDisabled,
} from "assets/index";
// import {  NoLoaFound, } from "assets/index";
import MNDataTableFilterV2 from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { iCategoryType } from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
// import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef } from "react";
import { getReimburementList } from "services/payors";
import { useAuthStore } from "stores/global/auth";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
import {
  allowAlphaNumericWithSymbols,
  formatToTitleCase,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { isEmpty } from "lodash";
import { useReimbursementTableStore } from "./ReimbursementTableStore";

dayjs.extend(utc);

const claimType = [
  {
    categoryFilterLabel: "Claim Type",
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
      {
        label: `Inpatient (IP)`,
        name: "inpatient (ip)",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Pharmacy / Medicine`,
        name: "pharmacy / medicine",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Emergency`,
        name: "emergency",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Optical`,
        name: "optical",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Dental`,
        name: "dental",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Maternity`,
        name: "maternity",
        className: "ion-no-padding ion-no-margin",
      },

      {
        label: `Auto Immune Benefits`,
        name: "auto immune benefits",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Mental Health Care Benefits`,
        name: "mental health care benefits",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Annual Physical Examination (APE)",
        name: "annual physical examination (ape)",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Sports coverage",
        name: "sports coverage",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Free Newborn Coverage",
        name: "free newbord coverage",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Antivenom",
        name: "antivenom",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Prophylaxis Injection",
        name: "prophylaxis Injection",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Mental Health Care Benefit",
        name: "mental health care benefit",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Prophylaxis Injection",
        name: "prophylaxis injection",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: "Sports Coverage",
        name: "sports coverage",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
] as iCategoryType[];

const statusType = [
  {
    categoryFilterLabel: "Status",
    categoriesCheck: [
      {
        label: `Submitted`,
        name: "submitted",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Approved`,
        name: "approved",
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

const ReimbursementTable = () => {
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
    selectedFilters 
  } = useReimbursementTableStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();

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

  const renderNoData = (
    <>
      <div className="mn-flex gap-8 column loa-no-data">
        <MNNoDataAvailable
          icon={<NoLoaFound />}
          text="No reimbursement request available."
        />
      </div>
    </>
  );

  const handleButtonClick = (loa: iReimbursementList) => {
    // goTo(`${ROUTES_URL.reimbursement.viewDetails}`);
    goTo(
      ROUTES_URL.reimbursement.viewDetails.replace(
        ":id",
        loa.reimbursementId.toString()
      )
    );
  };

  const filter = useMemo(() => {
    const splitAndFilter = (value: string | undefined) => {
      if (!value) return [];
      const split = value.split(",");
      return split.filter((item) => item.trim() !== "");
    };

    return {
      externalId: authUser?.profile?.id || "",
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
    data: reimbursementData,
  } = useQuery({
    queryKey: ["GET_REIMBURSEMENT_LIST", page, filter],
    queryFn: async () => {
      if (
        !!filter.searchValue &&
        !DEFAULT_REGEX_SEARCH_VALIDATION.test(filter.searchValue ?? "")
      ) {
        // console.log("Search validation failed, returning null");
        return null;
      }
      const fetchData = await getReimburementList({ ...filter });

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

  const renderSearchBar = (
    <IonSearchbar
      placeholder={
        memberAccountDetails?.accountType === "Primary"
          ? "Search claim type or member name"
          : "Search claim type"
      }
      className={`mn-search-input at-search-input ${breakpoint}`}
      onKeyDown={allowAlphaNumericWithSymbols}
      onPaste={handlePasteAlphaNumericWithSymbols}
      onIonInput={({ detail: { value } }) => handleSearch(value ?? "")}
      value={searchValue}
      maxlength={DEFAULT_MAX}
    />
  );

  const handleResetFilter = () => {
    setSelectedFilters(null);
  };

  const renderFilter = (
    <MNDataTableFilterV2
      topChkBoxList={claimType}
      bottomChkBoxList={statusType}
      onFilterSubmitted={(filters) => {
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

  useEffect(() => {
    return () => {
      handleResetFilter();
      setSelectedSort(null);
    };
  }, []);

  const isRequestBtnDisabled = !userAllowedUrls.includes(
    ROUTES_URL.reimbursement.request
  );
  const requestBtnIconClass = "reimbursement-request-icon";
  const renderRequestButton = (
    <MNButton
      className={`reimbursement-button ${breakpoint}`}
      onClick={() => {
        goTo(ROUTES_URL.reimbursement.request);
      }}
      disabled={!userAllowedUrls.includes(ROUTES_URL.reimbursement.request)}
    >
      {isRequestBtnDisabled ? (
        <RequestReimbursementIconDisabled className={requestBtnIconClass} />
      ) : (
        <RequestReimbursementIcon className={requestBtnIconClass} />
      )}
      Request Reimbursement
    </MNButton>
  );

  const renderPagination = (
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

  const hasData = !isMobile
    ? dataTable?.length > 0 && !isLoading
    : Array.isArray(reimbursementData) && reimbursementData.length > 0;

  const renderTable = (
    <>
      <div
        className={
          isMobile
            ? "mm-reimbursement-search mn-flex row item-center between gap-8"
            : `mm-reimbursement-search mn-flex item-center between ${breakpoint}`
        }
      >
        {isMobile ? (
          <>
            {renderSearchBar}
            {renderFilter}
          </>
        ) : (
          <div className="mm-reimbursement-search-left mn-flex row">
            {renderSearchBar}
            {renderFilter}
          </div>
        )}
        {renderRequestButton}
      </div>

      {!isLoading && !isRefetching ? (
        hasData ? (
          <>
            {isMobile ? (
              <div className="mn-flex gap-16 column">
                {reimbursementData?.map((reim, index) => (
                  <MNButton
                    key={index}
                    className="mm-reimbursement-view-button"
                    fill="outline"
                    onClick={() => handleButtonClick(reim)}
                  >
                    <div className="mn-flex column button-content-wrapper align-left ellipsis">
                      <IonLabel className="mn-text no-weight-16 bold">
                        {`${reim.claimType} #${reim.reimbursementId}`}
                      </IonLabel>
                      <div className="mn-flex center-details between item-center">
                        <div className="label-name">
                          <IonLabel className="medium mn-key-text-no-weight">
                            {formatToTitleCase(reim.memberName)}
                          </IonLabel>
                        </div>
                        <IonLabel
                          className={`mn-status-container ${reim.status.toLowerCase()}`}
                        >
                          {reim.status}
                        </IonLabel>
                      </div>
                      <IonLabel className="medium mn-key-text-no-weight">
                        {dayjs(reim.dateOfRequest)
                          .format("DD-MMM-YYYY")
                          .toUpperCase()}
                      </IonLabel>
                    </div>
                  </MNButton>
                ))}
              </div>
            ) : (
              <MNDataTable
                columns={ReimbursementViewColumns}
                data={dataTable}
                isLoading={false}
              />
            )}
            {renderPagination}
          </>
        ) : hasFilterItems ? (
          renderNoResults
        ) : (
          renderNoData
        )
      ) : (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      )}
    </>
  );

  return (
    <div className={`reimbursement-ctnr mn-flex column gap-16 ${breakpoint} `}>
      <IonLabel className="custom-form-name mn-font-m bold">
        List of Reimbursements
      </IonLabel>
      {renderTable}
    </div>
  );
};

export default ReimbursementTable;

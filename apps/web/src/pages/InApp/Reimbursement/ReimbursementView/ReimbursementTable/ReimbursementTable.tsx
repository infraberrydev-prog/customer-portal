import { IonLabel, IonSearchbar } from "@ionic/react";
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
import { RequestReimbursementIcon, NoLoaFound } from "assets/index";
import MNDataTableFilterV2 from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { iCategoryType } from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef } from "react";
import { getReimburementList } from "services/payors";
import { useAuthStore } from "stores/global/auth";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import dayjs from "dayjs";
import { useEncountersStore } from "pages/InApp/KonsultaProfile/MemberView/EncountersTable/store";

const claimType = [
  {
    categoryFilterLabel: "Claim Type",
    categoriesCheck: [
      {
        label: `Consultation`,
        name: "consultation",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Inpatient (IP)`,
        name: "inpatient",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Pharmacy / Medicine`,
        name: "pharmacy",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Optical`,
        name: "optical",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Maternity`,
        name: "maternity",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Dental`,
        name: "dental",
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
  // const { handleSetSearchValue, searchValue } =
  const { dataTable, handleSetTableData, handleSetSearchValue, searchValue } =
    useMNTableUtil();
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
  const { authUser } = useAuthStore();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const { setSelectedFilters, setSelectedSort, selectedSort, selectedFilters } =
    useEncountersStore();

  const renderNoData = (
    <>
      <div className="mn-flex gap-8 column loa-no-data">
        <MNNoDataAvailable
          icon={<NoLoaFound />}
          text="Reimbursement Not Found"
          description="Would you like to Request Reimbursement?"
        />
        <MNButton className="neutral" fill="outline" size="medium">
          <IonLabel className="previous-text">
            Yes, Request Reimbursement
          </IonLabel>
        </MNButton>
      </div>
    </>
  );

  // useEffect(() => {
  //   console.log(`ismobile: ${isMobile}`);
  //   console.log("breakpoint:", breakpoint);
  // }, [isMobile, breakpoint]);

  const handleButtonClick = (loa: iReimbursementList) => {
    // navigate(ROUTES_URL.reimbursement.viewDetails, {
    //   state: {
    //     requestType: loa.claimType,
    //     requestId: loa.claimNumber,
    //     status: loa.status,
    //   },
    // });
    console.log(loa);
  };

  const { memberAccountDetails } = useMemberAccountDetailsStore();
  // const generateFilterResult = () => {
  //   const result: { [key: string]: string[] } = {};
  //   return result;
  // };

  // const filter = useMemo(() => {
  //   //const list = generateFilterResult();
  //   return {
  //     externalId: authUser?.profile?.id || "",
  //     searchValue,
  //     pageNumber: page,
  //     displayPerPage: 10,
  //     // orderBy: selectedSort || "asc",
  //     orderBy: "asc",
  //     // status: list?.Status?.length ? list.Status[0] : undefined,
  //     status: undefined,
  //     // claimType: list?.ClaimType?.length ? list.ClaimType[0] : undefined
  //     claimType: undefined,
  //   };
  //   // }, [searchValue, selectedFilters, page, selectedSort]);
  // }, [searchValue, page]);

  const filter = useMemo(() => {
    return {
      externalId: authUser?.profile?.id || "",
      searchValue,
      pageNumber: page,
      displayPerPage: 10,
      orderBy: selectedSort || "asc",
      status: selectedFilters?.statusTypes?.split(",") || [],
      claimType: selectedFilters?.claimTypes?.split(",") || [],
    };
  }, [searchValue, page, authUser?.profile?.id, selectedSort, selectedFilters]);

  const {
    isLoading,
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
        console.log("Search validation failed, returning null");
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

  useEffect(() => {
    console.log(selectedFilters, "--selectedFilters");

    // Get claimTypes as array
    const claimTypesArray = selectedFilters?.claimTypes?.split(",") || [];
    console.log("Claim Types:", claimTypesArray);

    // If you need individual claim types
    claimTypesArray.forEach((claimType) => {
      console.log("Individual claim type:", claimType);
    });
  }, [selectedFilters]);

  const renderTable = isMobile ? (
    <>
      {/* <MNMobileDataCard columns={ViewLoaColumnsMobile} data={sampleLoaData} /> */}
      <div className="mm-reimbursement-search mn-flex row item-center between gap-8">
        <IonSearchbar
          placeholder={
            memberAccountDetails?.accountType === "Primary"
              ? "Search claim type or member name"
              : "Search claim type"
          }
          className={`mn-search-input at-search-input ${breakpoint}`}
          onIonInput={({ detail: { value } }) => handleSearch(value ?? "")}
          value={searchValue}
          maxlength={DEFAULT_MAX}
        />
        <MNDataTableFilterV2
          topChkBoxList={claimType}
          bottomChkBoxList={statusType}
          onFilterSubmitted={(filters) => {
            console.log(filters, "testFilters");
            setSelectedFilters(filters);
          }}
          handleSelectedSort={(sortOption) => {
            setSelectedSort(sortOption);
          }}
        />
      </div>
      <MNButton
        className={`reimbursement-button ${breakpoint}`}
        onClick={() => {
          goTo(ROUTES_URL.reimbursement.request);
        }}
      >
        <RequestReimbursementIcon className="reimbursement-request-icon" />
        Request Reimbursement
      </MNButton>

      <div className="mn-flex gap-16 column">
        {Array.isArray(reimbursementData) &&
          reimbursementData.map((reim, index) => (
            <MNButton
              key={index}
              className={`mm-reimbursement-view-button`}
              fill="outline"
              onClick={() => handleButtonClick(reim)}
            >
              <div className="mn-flex column gap-4 button-content-wrapper align-left">
                <IonLabel className="mn-text no-weight-16 bold">
                  {`${reim.claimType} #${reim.claimNumber}`}
                </IonLabel>
                <IonLabel className="medium mn-key-text-no-weight ellipsis">
                  {reim.memberName}
                  {/* todo: add isDependent here to remove when dependent login */}
                </IonLabel>
                <IonLabel className="medium mn-key-text-no-weight">
                  {dayjs(reim.dateOfRequest)
                    .format("YYYY-MMM-DD")
                    .toUpperCase()}
                </IonLabel>
              </div>

              <IonLabel
                className={`mn-status-container ${reim.status.toLocaleLowerCase()}`}
              >
                {reim.status}
              </IonLabel>
            </MNButton>
          ))}
      </div>
      <MNPagination
        totalRows={200}
        currentPage={page ?? 1}
        totalPages={10}
        onNextPage={handleNextPage}
        onPrevPage={handlePrevPage}
        onPageClick={handPageClick}
        displayPerPage={10}
      />
    </>
  ) : (
    <>
      {dataTable?.length && !isLoading ? (
        <>
          <div
            className={`mm-reimbursement-search mn-flex item-center between ${breakpoint}`}
          >
            <div className="mm-reimbursement-search-left mn-flex row">
              <IonSearchbar
                placeholder={
                  memberAccountDetails?.accountType === "Primary"
                    ? "Search claim type or member name"
                    : "Search claim type"
                }
                className="mn-search-input at-search-input"
                onIonInput={({ detail: { value } }) => {
                  handleSetPage(1);
                  handleSetSearchValue(value ?? "");
                }}
                value={searchValue}
                maxlength={DEFAULT_MAX}
              />

              <MNDataTableFilterV2
                topChkBoxList={claimType}
                bottomChkBoxList={statusType}
                onFilterSubmitted={(filters) => {
                  console.log(filters);
                }}
                handleSelectedSort={(sortOption) => {
                  setSelectedSort(sortOption);
                }}
              />
            </div>
            <MNButton
              className={`reimbursement-button ${breakpoint}`}
              onClick={() => {
                goTo(ROUTES_URL.reimbursement.request);
              }}
            >
              <RequestReimbursementIcon className="reimbursement-request-icon" />
              Request Reimbursement
            </MNButton>
            {dataTable?.length > 0 ? (
              <MNDataTable
                columns={ReimbursementViewColumns}
                data={dataTable}
                isLoading={isLoading}
              />
            ) : (
              renderNoData
            )}
          </div>
          <MNPagination
            totalRows={totalRows}
            currentPage={page}
            totalPages={totalPages ? totalPages : 1}
            onNextPage={handleNextPage}
            onPrevPage={handlePrevPage}
            onPageClick={handPageClick}
            displayPerPage={10}
          />
        </>
      ) : (
        renderNoData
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

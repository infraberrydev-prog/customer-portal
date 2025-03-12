import { useEffect, useMemo } from "react";
import "./AuditTrailTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";
import dayjs from "dayjs";

import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonLabel, IonSearchbar } from "@ionic/react";

import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { GroupUserIcon, NoSearchResult } from "assets/index";
import { getAuditTrailData, downloadAuditTrail } from "services/audit";
import { AuditTrailColumns } from "./Columns";
import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useAuditTrailStore } from "./store";
import { DownloadIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";

import MNPagination from "components/MNPagination/MNPagination";
import { useMNPagination } from "utils/hooks/useMNPagination";

import { AUDIT_SORT_OPTIONS } from "../config";

const moduleCheckItems = [
  {
    categoryFilterLabel: "Module",
    categoriesCheck: [
      {
        label: `Member Management`,
        name: "Member Management",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Audit Trail`,
        name: "Audit Trail",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `User Session`,
        name: "User Session",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
] as iCategoryType[];

const AuditTrailTable = () => {
  const { setSelectedFilters, selectedFilters, setSelectedSort, selectedSort } =
    useAuditTrailStore();

  const breakpoint = useBreakpoint();
  const { dataTable, handleSetTableData, handleSetSearchValue, searchValue } =
    useMNTableUtil();

  const {
    page,
    handleSetTotalPages,
    totalPages,
    totalRows,
    handleSetTotalRows,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();

  const { data: auditTrailData, refetch } = useQuery({
    queryKey: ["GET_AUDIT_TRAIL", page],
    queryFn: async () => {
      console.info("@@@@@@", filter);
      const fetchData = await getAuditTrailData({ params: filter });
      if (fetchData) {
        handleSetTotalPages(fetchData.meta.totalPages);
        handleSetTotalRows(fetchData.meta.totalNumber);
        return fetchData.audits;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  const downloadAuditTrailData = async () => {
    const resp = await downloadAuditTrail({ params: filter });
    console.info(resp?.downloadUrls);
    if (resp?.downloadUrls) {
      window.open(resp?.downloadUrls, "_blank");
    }
  };

  const filter = useMemo(() => {
    // console.info(searchValue);
    // static only just to execute search function (remove this whole condition for API integration)
    if (searchValue) {
      // temporary no data
      handleSetTableData([]);
    } else if (auditTrailData) {
      // set it into empty array to hide Encounters table for withou carespan
      handleSetTableData(auditTrailData as []);
      // handleSetTableData(auditTrailData?.audits as []);
    }
    console.info(searchValue);
    return {
      searchValue,
      module: selectedFilters?.list?.split(",") || [],
      pageNumber: page,
      displayPerPage: 10,
      sortBy: "name",
      orderBy: selectedSort || "asc",
      dateFrom: selectedFilters?.dateFrom
        ? dayjs(selectedFilters?.dateFrom).format("YYYY-MM-DD")
        : undefined,
      dateTo: selectedFilters?.dateFrom
        ? dayjs(selectedFilters?.dateTo).format("YYYY-MM-DD")
        : undefined,
    };
  }, [searchValue, selectedFilters, page, selectedSort]);

  useEffect(() => {
    refetch();
  }, [filter]);

  useEffect(() => {
    console.info("recall");
    // set it into empty array to hide Encounters table for withou carespan
    if (auditTrailData) {
      // handleSetTableData(auditTrailData as []);
      handleSetTableData(auditTrailData as []);
    }
  }, [auditTrailData]);

  const RenderNoDataView = () => {
    return searchValue ? (
      <MNNoDataAvailable
        icon={<NoSearchResult />}
        text="No results found."
        description="Please adjust your search criteria and try again."
      />
    ) : (
      <MNNoDataAvailable
        icon={<GroupUserIcon />}
        text="No log data available."
        className="at-no-data"
      />
    );
  };

  useEffect(() => {
    console.info(selectedFilters, selectedSort);
  }, [selectedFilters, selectedSort]);

  return (
    <div
      className={`hr-audit-trail-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <div className="at-title-desc">
        <IonLabel className="at-title">FX Manufacturing, Inc.</IonLabel>
      </div>

      {/* SHOW MORE */}
      <div className="audit-trail-table">
        <div className="search-filter-cntr">
          <div className="search-audit-trail-cntr">
            <IonSearchbar
              placeholder="Search user, module or action"
              className="mn-search-input at-search-input"
              onIonChange={({ detail: { value } }) =>
                handleSetSearchValue(value ?? "")
              }
              value={searchValue}
            />
          </div>
          <MNDataTableFilter
            hideClearSelectOption
            sortOptions={AUDIT_SORT_OPTIONS}
            className="audit-filter-cntr"
            categoryChkBoxList={moduleCheckItems}
            onFilterSubmitted={(data) => {
              setSelectedFilters(data);
            }}
            handleSelectedSort={(data) => {
              setSelectedSort(data);
            }}
            onResetFilter={() => setSelectedFilters(null)}
          />
        </div>
        <div className="add-audit-cta">
          <MNButton onClick={downloadAuditTrailData}>
            <DownloadIcon className="add-audit-icon" />
            Download Data
          </MNButton>
        </div>
      </div>
      {dataTable.length ? (
        <>
          <MNDataTable
            columns={AuditTrailColumns}
            data={auditTrailData ? auditTrailData : []}
          />
          <MNPagination
            totalRows={totalRows}
            currentPage={page ?? 1}
            totalPages={totalPages ? totalPages : 1}
            onNextPage={handleNextPage}
            onPrevPage={handlePrevPage}
            onPageClick={handPageClick}
            displayPerPage={10}
          />
        </>
      ) : (
        <RenderNoDataView />
      )}
    </div>
  );
};

export default AuditTrailTable;

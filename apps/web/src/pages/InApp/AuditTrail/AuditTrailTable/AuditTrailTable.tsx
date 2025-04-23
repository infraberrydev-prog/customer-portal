import { useEffect, useMemo } from "react";
import "./AuditTrailTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";
import dayjs from "dayjs";

import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonLabel, IonSearchbar } from "@ionic/react";

import { getApiErrorMsg, useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { GroupUserIcon, NoSearchResult } from "assets/index";
import { getAuditTrailData, downloadAuditTrail } from "services/audit";
import { AuditTrailColumns } from "./Columns";
import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useAuditTrailStore } from "../store";
import { DownloadIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";

import MNPagination from "components/MNPagination/MNPagination";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { isEmpty } from "lodash";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

import { AUDIT_SORT_OPTIONS } from "../config";
import {
  DEFAULT_MAX,
  DEFAULT_REGEX_SEARCH_VALIDATION,
} from "utils/lib/validations";
import { useAuthStore } from "../../../../stores/global/auth";
import { useMNDialogStore } from "../../../../components/MNDialog/store";
import DownloadConfirmDialog from "./DownloadConfirmDialog/DownloadConfirmDialog";
import { AxiosError } from "axios";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";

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

  const { showDialog, hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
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

  const filter = useMemo(() => {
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

  const handleResetFilter = () => {
    setSelectedFilters(null);
  };

  useEffect(() => {
    return () => {
      handleResetFilter();
    };
  }, []);

  const {
    isError,
    error,
    data: auditTrailData,
    isLoading: loadingAuditTrail,
  } = useQuery({
    queryKey: ["GET_AUDIT_TRAILS", page, filter],
    queryFn: async () => {
      if (
        !!filter.searchValue &&
        !DEFAULT_REGEX_SEARCH_VALIDATION.test(filter.searchValue ?? "")
      )
        return null;
      const fetchData = await getAuditTrailData({ params: filter });

      if (fetchData) {
        handleSetTotalPages(fetchData.meta.totalPages);
        handleSetTotalRows(fetchData.meta.totalNumber);
        handleSetTableData(fetchData?.audits as []);
        return fetchData.audits;
      } else {
        return null;
      }
    },
    retry: 1,
  });
  useMNDisplayError({
    isError,
    error,
    callBackFn: () => {
      handleSetTableData([]);
    },
  });

  const hasFilterItems =
    !isEmpty(searchValue) || selectedFilters || selectedSort;

  const loadingTable = loadingAuditTrail;

  const handleDownloadAuditTrail = async () => {
    try {
      const resp = await downloadAuditTrail({ params: filter });

      if (resp?.downloadUrls) {
        window.open(resp?.downloadUrls, "_blank");
      }
      hideDialog();
    } catch (error) {
      console.log("error -- ", error);
      const axiosError = error as unknown as AxiosError;
      const errorResp = getApiErrorMsg(axiosError);
      showToast("error", {
        message: errorResp,
      });
    }
  };

  const handleShowConfirmDownload = () => {
    showDialog({
      dialogComponent: (
        <DownloadConfirmDialog onClick={handleDownloadAuditTrail} />
      ),
      hideCloseBtn: true,
    });
  };

  useEffect(() => {
    // set it into empty array to hide Encounters table for withou carespan
    if (auditTrailData) {
      handleSetTableData(isError ? [] : (auditTrailData as []));
    }
  }, [auditTrailData, isError]);

  const RenderNoDataView = () => {
    return isEmpty(dataTable) && hasFilterItems && !loadingTable ? (
      <MNNoDataAvailable
        icon={<NoSearchResult />}
        text="No results found."
        description="Please adjust your search criteria and try again."
      />
    ) : (
      !loadingTable && (
        <MNNoDataAvailable
          icon={<GroupUserIcon />}
          text="No log data available."
          className="at-no-data"
        />
      )
    );
  };

  const renderTableView = useMemo(() => {
    return dataTable && !isEmpty(dataTable) ? (
      <>
        <MNDataTable
          columns={AuditTrailColumns}
          data={auditTrailData ? auditTrailData : []}
          isLoading={loadingTable}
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
    );
  }, [dataTable, hasFilterItems, loadingTable]);

  const { authUser } = useAuthStore();
  const userCompany = authUser && authUser.employmentInformation.account.name;

  return (
    <div
      className={`hr-audit-trail-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <div className="at-title-desc">
        <IonLabel className="at-title">{userCompany ?? ""}</IonLabel>
      </div>

      {/* SHOW MORE */}
      <div className="audit-trail-table">
        <div className="search-filter-cntr">
          <div className="search-audit-trail-cntr">
            <IonSearchbar
              placeholder="Search user, module or action"
              className="mn-search-input at-search-input"
              onIonInput={({ detail: { value } }) => {
                handleSetPage(1);
                handleSetSearchValue(value ?? "");
              }}
              value={searchValue}
              maxlength={DEFAULT_MAX}
            />
          </div>
          <MNDataTableFilter
            hideClearSelectOption
            sortOptions={AUDIT_SORT_OPTIONS}
            className="audit-filter-cntr"
            categoryChkBoxList={moduleCheckItems}
            onFilterSubmitted={(data) => {
              setSelectedFilters(data);
              handleSetPage(1);
            }}
            handleSelectedSort={(data) => {
              setSelectedSort(data);
              handleSetPage(1);
            }}
            onResetFilter={handleResetFilter}
          />
        </div>
        <div className="add-audit-cta">
          <MNButton onClick={handleShowConfirmDownload}>
            <DownloadIcon className="add-audit-icon" />
            Download Data
          </MNButton>
        </div>
      </div>
      {renderTableView}
    </div>
  );
};

export default AuditTrailTable;

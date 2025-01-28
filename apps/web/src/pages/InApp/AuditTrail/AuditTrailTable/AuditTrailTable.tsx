import { useEffect, useMemo, useState } from "react";
import "./AuditTrailTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";

import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonLabel, IonSearchbar } from "@ionic/react";

import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { GroupUserIcon, NoSearchResult } from "assets/index";
import { getAuditTrailData } from "services/audit";
import { AuditTrailMobileColumns, AuditTrailColumns } from "./Columns";
import MNDataTableFilter, {
  iSelectOptionsProps,
} from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { useAuditTrailStore } from "./store";
import { DownloadIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";

import MNPagination from "components/MNPagination/MNPagination";
import { useMNPagination } from "utils/hooks/useMNPagination";

const sortOptions = [
  {
    label: "Newest to oldest",
    value: "Newest to oldest",
  },
  {
    label: "Oldest to newest",
    value: "Oldest to newest",
  },
  {
    label: "Highest amount to lowest amount",
    value: "Highest amount to lowest amount",
  },
  {
    label: "Lowest amount to highest amount",
    value: "Lowest amount to highest amount",
  },
] as iSelectOptionsProps[];

const mmType = [
  {
    label: `All`,
    name: "all",
    className: "ion-no-padding ion-no-margin",
  },
  {
    label: `Health Screening`,
    name: "healthScreening",
    className: "ion-no-padding ion-no-margin",
  },
  {
    label: `Prescription`,
    name: "prescription",
    className: "ion-no-padding ion-no-margin",
  },
  {
    label: `Consultation`,
    name: "consultation",
    className: "ion-no-padding ion-no-margin",
  },
] as MNFormCheckboxProps[];

const AuditTrailTable = () => {
  const { setSelectedFilters, selectedFilters, setSelectedSort, selectedSort } =
    useAuditTrailStore();
  const [totalCount, setTotalCount] = useState<number>(0);

  const breakpoint = useBreakpoint();
  const { dataTable, handleSetTableData, handleSetSearchValue, searchValue } =
    useMNTableUtil();

  const {
    page,
    handleSetTotalPages,
    totalPages,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();

  const { data: dummyData } = useQuery({
    queryKey: ["GET_AUDIT_TRAI", page],
    queryFn: async () => {
      const fetchData = await getAuditTrailData({ params: filter });
      if (fetchData) {
        handleSetTotalPages(fetchData.meta.pagination.pageCount);
        setTotalCount(fetchData.meta.pagination.total);
        return fetchData.audits;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  const filter = useMemo(() => {
    console.info(searchValue);
    // static only just to execute search function (remove this whole condition for API integration)
    if (searchValue) {
      // temporary no data
      handleSetTableData([]);
    } else if (dummyData) {
      // set it into empty array to hide Encounters table for withou carespan
      handleSetTableData(dummyData as []);
      // handleSetTableData(dummyData?.audits as []);
    }

    return {
      searchValue,
      page,
    };
  }, [searchValue]);

  useEffect(() => {
    console.info("recall");
    // set it into empty array to hide Encounters table for withou carespan
    if (dummyData) {
      // handleSetTableData(dummyData as []);
      handleSetTableData(dummyData as []);
    }
  }, [dummyData]);

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={AuditTrailColumns} data={dataTable} />
    ) : (
      <MNMobileDataTable columns={AuditTrailMobileColumns} data={dataTable} />
    );
  };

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
            sortOptions={sortOptions}
            chkBoxList={mmType}
            onFilterSubmitted={(data) => {
              setSelectedFilters(data);
            }}
            selectedSort={(data) => {
              setSelectedSort(data);
            }}
          />
        </div>
        <div className="add-audit-cta">
          <MNButton>
            <DownloadIcon className="add-audit-icon" />
            Download Data
          </MNButton>
        </div>
      </div>
      {dataTable.length ? (
        <>
          <RenderTableView />
          <div className="audit-pagination">
            <div className="pagination-showing">
              Showing: 1-{dataTable.length} of {totalCount}
            </div>
            <div>
              <MNPagination
                currentPage={page ?? 1}
                totalPages={totalPages ? totalPages : 1}
                onNextPage={handleNextPage}
                onPrevPage={handlePrevPage}
                onPageClick={handPageClick}
              />
            </div>
            <div></div>
          </div>
        </>
      ) : (
        <RenderNoDataView />
      )}
    </div>
  );
};

export default AuditTrailTable;

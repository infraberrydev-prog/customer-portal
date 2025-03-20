import { useMemo } from "react";
import "./MemberTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";
import dayjs from "dayjs";

import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { trashOutline } from "ionicons/icons";
import MNTableFooterButton from "../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { GroupUserIcon, NoSearchResult } from "assets/index";
import { MemberManagementColumns } from "./Columns";
import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useMemberManagementStore } from "../store";
import { AddUserIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";

import ShareInfoConsentDialog from "../ShareInfoConsentDialog/ShareInfoConsentDialog";
import { useMNDialogStore } from "components/MNDialog/store";
import { MEMBER_FILTER, MEMBER_SORT_OPTIONS } from "../config";
import MNPagination from "../../../../components/MNPagination/MNPagination";
import { useMNPagination } from "../../../../utils/hooks/useMNPagination";
import { getMemberList } from "services/memberManagement";
import { useAuthStore } from "stores/global/auth";
import { isEmpty } from "lodash";
import { useMNDisplayError } from "../../../../utils/hooks/useMNDisplayError";
import { DEFAULT_MAX } from "utils/lib/validations";

const MemberTable = () => {
  const { setSelectedFilters, selectedFilters, setSelectedSort, selectedSort } =
    useMemberManagementStore();
  const breakpoint = useBreakpoint();
  const {
    dataTable,
    handleSetTableData,
    handleSetSearchValue,
    searchValue,

    handleRowSelection,
  } = useMNTableUtil();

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
  const { authUser } = useAuthStore();

  const { showDialog } = useMNDialogStore();

  console.log("selectedFilters ---- ", selectedFilters);

  const generateFilterResult = () => {
    const result: { [key: string]: string[] } = {};

    const selected = selectedFilters?.list.split(",");
    MEMBER_FILTER.forEach((category) => {
      const values: string[] = [];
      category.categoriesCheck.forEach((option) => {
        if (selected?.includes(option.name)) {
          values.push(option.label);
        }
      });
      const key: string = category.categoryFilterLabel;
      result[key] = values;
    });
    return result;
  };

  const filter = useMemo(() => {
    const list = generateFilterResult();
    console.log("list --- ", list);
    return {
      accountId: authUser?.employmentInformation.account.id,
      searchValue,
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
      gender: list?.Gender,
      status: list?.Status,
    };
  }, [searchValue, selectedFilters, page, selectedSort]);

  console.log("filter ---- ", filter);

  const {
    isError,
    error,
    isLoading: loadingMemberList,
  } = useQuery({
    queryKey: ["GET_MEMBER_MANAGEMENT_LIST", page, filter],
    queryFn: async () => {
      const fetchData = await getMemberList({ ...filter });
      console.info("fetchData::", fetchData);
      if (fetchData) {
        handleSetTotalPages(fetchData.meta.totalPages);
        handleSetTotalRows(fetchData.meta.totalNumber);
        console.log("fetchData.data?.members --- ", fetchData.data?.members);
        handleSetTableData(fetchData.data?.members as []);
        return fetchData.data?.members;
      } else {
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

  const hasFilterItems =
    !isEmpty(searchValue) || selectedFilters || selectedSort;

  const loadingTable = loadingMemberList;

  const renderTableView = useMemo(() => {
    return dataTable && !isEmpty(dataTable) ? (
      <>
        <MNDataTable
          columns={MemberManagementColumns}
          data={dataTable ? dataTable : []}
          enableRowSelection={true}
          handleSelectedRow={handleRowSelection}
          isLoading={loadingTable}
        />
        <div className="member-management-note">
          Only Inactive status rows can be edited or deleted. Otherwise, kindly
          send us an email to{" "}
          <span className="mm-email">mediflex_contactus@medilink.ph</span>.
        </div>
        <MNPagination
          totalRows={totalRows}
          displayPerPage={10}
          currentPage={page ?? 1}
          totalPages={totalPages ? totalPages : 1}
          onNextPage={handleNextPage}
          onPrevPage={handlePrevPage}
          onPageClick={handPageClick}
        />
      </>
    ) : isEmpty(dataTable) && hasFilterItems && !loadingTable ? (
      <MNNoDataAvailable
        icon={<NoSearchResult />}
        text="No results found."
        description="Please adjust your search criteria and filters, then try again."
      />
    ) : (
      !loadingTable && (
        <>
          <MNNoDataAvailable
            icon={<GroupUserIcon />}
            text="No member data available."
            className="mm-no-data"
          />
          <MNTableFooterButton
            btnLabel="Add Members"
            icon={<AddUserIcon />}
            iconSlot="start"
            className="mm-button-add-member"
            handleOnClick={() => {
              showDialog({
                dialogComponent: <ShareInfoConsentDialog />,
                hideCloseBtn: true,
              });
            }}
          />
        </>
      )
    );
  }, [dataTable, hasFilterItems, loadingTable]);

  const handleKeyUp = (e: React.KeyboardEvent) => {
    const input = e.target as HTMLInputElement;
    if (e.key === "Backspace" && isEmpty(input?.value)) {
      handleSetSearchValue(input?.value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const input = e.target as HTMLInputElement;
    if (e.key === "Enter") {
      handleSetSearchValue(input?.value);
    }

    if (e.key.length !== 1) return;

    const allowedCharRegex = /[A-Za-z0-9 ,.'&ñÑ-]/;
    if (!allowedCharRegex.test(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div
      className={`hr-member-management-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <div className="mm-title-desc">
        <IonLabel className="mm-title">FX Manufacturing, Inc. Member</IonLabel>
      </div>

      {/* SHOW MORE */}
      <div className="member-management-table">
        <div className="search-filter-cntr">
          <div className="search-member-management-cntr">
            <IonSearchbar
              placeholder="Search Mediflex ID or name"
              className="mn-search-input mm-search-input"
              // onIonChange={({ detail: { value } }) =>
              //   handleSetSearchValue(value ?? "")
              // }
              // onIonInput={handleSearchInput}
              // onIonInput={(e) => handleSetSearchValue(e.detail.value!)}
              onKeyDown={handleKeyDown}
              onKeyUp={handleKeyUp}
              onIonClear={() => handleSetSearchValue("")}
              value={searchValue}
              maxlength={DEFAULT_MAX}
            />
          </div>
          <MNDataTableFilter
            className="member-filter-cntr"
            sortOptions={MEMBER_SORT_OPTIONS}
            hideClearSelectOption
            categoryChkBoxList={MEMBER_FILTER}
            onFilterSubmitted={(data) => {
              setSelectedFilters(data);
            }}
            handleSelectedSort={(data) => {
              setSelectedSort(data);
            }}
            onResetFilter={() => setSelectedFilters(null)}
          />
        </div>
        <div className="add-member-cta">
          <MNButton
            onClick={() =>
              showDialog({
                dialogComponent: <ShareInfoConsentDialog />,
                hideCloseBtn: true,
              })
            }
          >
            <AddUserIcon className="add-member-icon" />
            Add Members
          </MNButton>
          <MNButton disabled>
            <IonIcon slot="start" icon={trashOutline} aria-hidden="true" />
            Delete
          </MNButton>
        </div>
      </div>

      {renderTableView}
    </div>
  );
};

export default MemberTable;

import { useEffect, useMemo } from "react";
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
import { getMemberManagement } from "services/memberManagement";
import { useAuthStore } from "stores/global/auth";

const MemberTable = () => {
  const { setSelectedFilters, selectedFilters, setSelectedSort, selectedSort } =
    useMemberManagementStore();
  const breakpoint = useBreakpoint();
  const {
    dataTable,
    handleSetTableData,
    handleSetSearchValue,
    searchValue,

    selectedRows,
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

  const { data: memberList, refetch } = useQuery({
    queryKey: ["GET_MEMBER_MANAGEMENT_LIST"],
    queryFn: async () => {
      const fetchData = await getMemberManagement({ ...filter });
      if (fetchData) {
        handleSetTotalPages(fetchData.meta.totalPages);
        handleSetTotalRows(fetchData.meta.totalNumber);
        return fetchData.data?.members;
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
    } else if (memberList) {
      handleSetTableData(memberList as []);
    }

    return {
      accountId: authUser?.profile.accountId,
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
    };
  }, [searchValue, selectedFilters, page, selectedSort]);

  useEffect(() => {
    refetch();
  }, [filter]);

  useEffect(() => {
    console.info("recall");
    // set it into empty array to hide Encounters table for withou carespan
    if (memberList) {
      handleSetTableData(memberList as []);
    }
  }, [memberList]);

  console.log("dataTable, page --- ", dataTable, page, memberList);
  console.log(selectedRows);

  const RenderNoDataView = () => {
    return searchValue ? (
      <MNNoDataAvailable
        icon={<NoSearchResult />}
        text="No results found."
        description="Please adjust your search criteria and try again."
      />
    ) : (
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
    );
  };

  useEffect(() => {
    console.info(selectedFilters, selectedSort);
  }, [selectedFilters, selectedSort]);

  console.log("memberList -- ", memberList);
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
              onIonChange={({ detail: { value } }) =>
                handleSetSearchValue(value ?? "")
              }
              value={searchValue}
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
      {dataTable.length ? (
        <>
          <MNDataTable
            columns={MemberManagementColumns}
            data={memberList ? memberList : []}
            enableRowSelection={true}
            handleSelectedRow={handleRowSelection}
          />
          <MNPagination
            totalRows={totalRows}
            currentPage={page ?? 1}
            totalPages={totalPages ? totalPages : 1}
            onNextPage={handleNextPage}
            onPrevPage={handlePrevPage}
            onPageClick={handPageClick}
          />
        </>
      ) : (
        <RenderNoDataView />
      )}
    </div>
  );
};

export default MemberTable;

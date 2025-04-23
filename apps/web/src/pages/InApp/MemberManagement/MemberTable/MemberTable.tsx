import { useEffect, useMemo } from "react";
import "./MemberTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";
import dayjs from "dayjs";

import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { trashOutline } from "ionicons/icons";
import MNTableFooterButton from "../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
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
import { deleteMembers, getMemberList } from "services/memberManagement";
import { useAuthStore } from "stores/global/auth";
import { isEmpty } from "lodash";
import { useMNDisplayError } from "../../../../utils/hooks/useMNDisplayError";
import {
  DEFAULT_MAX,
  DEFAULT_REGEX_SEARCH_VALIDATION,
} from "utils/lib/validations";
import { MEMBER_STATUS_CONFIG } from "../../../../types/Global/constants";
import DeleteConfirmation from "./DeleteConfirmation/DeleteConfirmation";
import { useFormsStore } from "../../../../stores/global/forms";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { queryClient } from "../../../../routes/RouterQuery";
import { iMemberManagementList } from "../../../../types/User/memberManagement";
import { checkConsent } from "services/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { ConsentModuleType } from "../../../../types/Global/global";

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
    validateSelectedRows,
  } = useMNTableUtil();
  const { goTo } = useNavigateAnimation();

  const {
    page,
    handleSetTotalPages,
    totalPages,
    totalRows,
    handleSetTotalRows,
    handPageClick,
    handleNextPage,
    handlePrevPage,
    handleSetPage,
  } = useMNPagination();
  const { authUser } = useAuthStore();
  const { setFormLoading } = useFormsStore();

  const { showDialog, hideDialog } = useMNDialogStore();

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

  const {
    isError,
    error,
    isLoading: loadingMemberList,
    isFetching,
  } = useQuery({
    queryKey: ["GET_MEMBER_MANAGEMENT_LIST", page, filter],
    queryFn: async () => {
      if (
        !!filter.searchValue &&
        !DEFAULT_REGEX_SEARCH_VALIDATION.test(filter.searchValue ?? "")
      )
        return null;
      const fetchData = await getMemberList({ ...filter });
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
  const validateRowOptions = validateSelectedRows({
    fieldName: "status",
    acceptedValue: MEMBER_STATUS_CONFIG.I.name,
    message:
      "Only Inactive members can be deleted. If you wish to delete an Active and Enrolled member's data, kindly email us at <b>mediflex_contactus@medilink.ph</b>.",
  });

  const handleRedirect = () => {
    return goTo(ROUTES_URL.memberManagement.addMember);
  };

  const renderTableView = useMemo(() => {
    return dataTable && !isEmpty(dataTable) ? (
      <>
        <MNDataTable
          columns={MemberManagementColumns}
          data={dataTable ? dataTable : []}
          enableRowSelection={true}
          handleSelectedRow={handleRowSelection}
          isLoading={loadingTable}
          validateRowsOptions={validateRowOptions}
          selectedRows={selectedRows}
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
      !loadingTable &&
      !isFetching && (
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
                dialogComponent: (
                  <ShareInfoConsentDialog
                    onClickAgreeRoute={handleRedirect}
                    module={"employeemanagement"}
                    memberId={String(authUser?.profile?.id)}
                  />
                ),
                hideCloseBtn: true,
              });
            }}
          />
        </>
      )
    );
  }, [
    dataTable,
    hasFilterItems,
    loadingTable,
    validateRowOptions,
    selectedRows,
  ]);

  const userCompany = authUser && authUser.employmentInformation.account.name;

  const handleConfirm = async () => {
    setFormLoading(true);
    try {
      if (selectedRows && !isEmpty(selectedRows) && authUser) {
        const memberExternalIds = selectedRows.map(
          (row: iMemberManagementList) => {
            return {
              ids: row.memberExternalId,
            };
          }
        );
        const deleteResp = await deleteMembers({
          memberExternalIds,
          adminExternalId: authUser?.profile.id,
        });
        console.log("memberExternalIds ---- ", memberExternalIds);
        if (deleteResp && deleteResp.status.success) {
          queryClient.invalidateQueries({
            queryKey: ["GET_MEMBER_MANAGEMENT_LIST"],
          });
          handleRowSelection([]);
          hideDialog();
          showToast("success", {
            message: `Successfully deleted ${selectedRows.length} member/s!`,
          });
          setFormLoading(false);
        }
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
      setFormLoading(false);
    }
  };

  const handleAddMembers = async ({
    module,
  }: {
    module: ConsentModuleType;
  }) => {
    try {
      const checkIDconsent = await checkConsent({
        memberId: String(authUser?.profile?.id),
        module: module,
      });
      console.log("check id consent", checkIDconsent);
      if (checkIDconsent) {
        handleRedirect();
      } /* else { // TODO: no error handling on BE side for now
        showDialog({
          dialogComponent: (
            <ShareInfoConsentDialog 
              onClickAgreeRoute={handleRedirect} 
              module={module} 
              memberId={String(authUser?.profile?.id)}
            />
          ),
          hideCloseBtn: true,
        });
      } */
    } catch (error) {
      console.log("error -- ", error);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      // TODO: no error handling on BE side for now
      if (respError.statusCode === 404) {
        showDialog({
          dialogComponent: (
            <ShareInfoConsentDialog
              onClickAgreeRoute={handleRedirect}
              module={module}
              memberId={String(authUser?.profile?.id)}
            />
          ),
          hideCloseBtn: true,
        });
      }
    }
  };

  const handleDeleteSelected = () => {
    showDialog({
      dialogComponent: <DeleteConfirmation onConfirm={handleConfirm} />,
      hideCloseBtn: true,
    });
  };
  const handleResetFilter = () => {
    setSelectedFilters(null);
  };

  useEffect(() => {
    return () => {
      handleResetFilter();
    };
  }, []);

  return (
    <div
      className={`hr-member-management-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <div className="mm-title-desc">
        <IonLabel className="mm-title">{`${
          userCompany ?? ""
        } Members`}</IonLabel>
      </div>

      {/* SHOW MORE */}
      <div className="member-management-table">
        <div className="search-filter-cntr">
          <div className="search-member-management-cntr">
            <IonSearchbar
              placeholder="Search Mediflex ID or name"
              className="mn-search-input mm-search-input"
              onIonInput={({ detail: { value } }) => {
                console.info(value);
                handleSetSearchValue(value ?? "");
                handleSetPage(1);
              }}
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
              handleSetPage(1);
            }}
            handleSelectedSort={(data) => {
              setSelectedSort(data);
              handleSetPage(1);
            }}
            onResetFilter={handleResetFilter}
          />
        </div>
        <div className="add-member-cta">
          <MNButton
            onClick={() => handleAddMembers({ module: "employeemanagement" })}
          >
            <AddUserIcon className="add-member-icon" />
            Add Members
          </MNButton>
          <MNButton
            disabled={!validateRowOptions?.allowed}
            onClick={handleDeleteSelected}
          >
            <IonIcon slot="start" icon={trashOutline} />
            Delete
          </MNButton>
        </div>
      </div>

      {renderTableView}
    </div>
  );
};

export default MemberTable;

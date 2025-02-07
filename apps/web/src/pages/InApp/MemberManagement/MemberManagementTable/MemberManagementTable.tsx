import { useEffect, useMemo } from "react";
import "./MemberManagementTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";

import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { trashOutline } from "ionicons/icons";
import MNTableFooterButton from "../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { GroupUserIcon, NoSearchResult } from "assets/index";
import { getMemberManagement } from "../../../../services/kpp/members";
import {
  MemberManagementMobileColumns,
  MemberManagementColumns,
} from "./Columns";
import MNDataTableFilter, {
  iSelectOptionsProps,
} from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { useMemberManagementStore } from "../store";
import { AddUserIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";

import ShareInfoConsentDialog from "../ShareInfoConsentDialog/ShareInfoConsentDialog";
import { useMNDialogStore } from "components/MNDialog/store";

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

const MemberManagementTable = () => {
  const { setSelectedFilters, selectedFilters, setSelectedSort, selectedSort } =
    useMemberManagementStore();
  const breakpoint = useBreakpoint();
  const {
    dataTable,
    handleSetTableData,
    page,
    handleSetSearchValue,
    searchValue,
  } = useMNTableUtil();
  const { showDialog } = useMNDialogStore();

  const { data: dummyData } = useQuery({
    queryKey: ["GET_HEALTH_CREDITS"],
    queryFn: async () => {
      const fetchData = await getMemberManagement({ params: filter });
      if (fetchData) {
        return fetchData;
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
      handleSetTableData([]);
      // handleSetTableData(dummyData as []);
    }

    return {
      searchValue,
    };
  }, [searchValue]);

  useEffect(() => {
    console.info("recall");
    // set it into empty array to hide Encounters table for withou carespan
    if (dummyData) {
      // handleSetTableData(dummyData as []);
      handleSetTableData([]);
    }
  }, [dummyData]);

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={MemberManagementColumns} data={[]} />
    ) : (
      <MNMobileDataTable
        columns={MemberManagementMobileColumns}
        data={dataTable}
      />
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
              placeholder="Search member ID or name"
              className="mn-search-input mm-search-input"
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
      {dataTable.length ? <RenderTableView /> : <RenderNoDataView />}
    </div>
  );
};

export default MemberManagementTable;

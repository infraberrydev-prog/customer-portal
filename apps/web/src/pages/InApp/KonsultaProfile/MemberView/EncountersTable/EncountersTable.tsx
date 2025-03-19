import { useEffect, useMemo } from "react";
import "./EncountersTable.scss";
import { useMNTableUtil } from "../../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { add } from "ionicons/icons";
import MNTableFooterButton from "../../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { TransactionNoDataIcon, NoSearchResult } from "assets/index";
import { getMemberEncounters } from "../../../../../services/kpp/members";
import {
  MemberEncountersColumns,
  MemberEncountersMobileColumns,
} from "./Columns";
import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useEncountersStore } from "./store";
import { isEmpty } from "lodash";
import MNMobileDataTable from "../../../../../components/Table/MNMobileDataTable/MNMobileDataTable";
import { DEFAULT_MAX } from "utils/lib/validations";

const availmentType = [
  {
    categoryFilterLabel: "Availment Type",
    categoriesCheck: [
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
    ],
  },
] as iCategoryType[];

const EncountersTable = () => {
  const { setSelectedFilters, selectedFilters, setSelectedSort, selectedSort } =
    useEncountersStore();
  const breakpoint = useBreakpoint();
  const {
    dataTable,
    handleSetTableData,
    page,
    handleLoadMoreData,
    handleSetSearchValue,
    searchValue,
    selectedRows,
    handleRowSelection,
  } = useMNTableUtil();

  const { data: dummyData } = useQuery({
    queryKey: ["GET_MEMBER_ENCOUNTERS"],
    queryFn: async () => {
      const fetchData = await getMemberEncounters({ params: filter });
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  const isMobile = breakpoint === "mobile";

  const filter = useMemo(() => {
    // console.info(searchValue);
    // // static only just to execute search function (remove this whole condition for API integration)
    if (!isEmpty(searchValue)) {
      // temporary no data
      handleSetTableData([]);
    } else if (dummyData) {
      // set it into empty array to hide Encounters table for withou carespan
      // handleSetTableData([]);
      handleSetTableData(dummyData as []);
    }
    return {
      searchValue,
    };
  }, [searchValue, dummyData]);

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  useEffect(() => {
    console.log("Selected Rows:", selectedRows);
  }, [selectedRows]);

  const RenderNoDataView = () => {
    return searchValue ? (
      <MNNoDataAvailable
        icon={<NoSearchResult />}
        text="No results found."
        description="Please adjust your search criteria and try again."
      />
    ) : (
      <MNNoDataAvailable
        icon={<TransactionNoDataIcon />}
        text="No encounters available yet."
        description="Schedule your first comprehensive medical screening to get started."
      />
    );
  };

  useEffect(() => {
    console.info(selectedFilters, selectedSort);
  }, [selectedFilters, selectedSort]);

  return (
    <div
      className={`hr-hc-transaction-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <>
        <div className="konsulta-encounter-table">
          <div className="search-encounter-cntr">
            <IonSearchbar
              placeholder="Search Encounter ID"
              className="mn-search-input"
              onIonChange={({ detail: { value } }) =>
                handleSetSearchValue(value ?? "")
              }
              onIonClear={() => {
                handleSetSearchValue("");
                handleSetTableData(dummyData);
              }}
              value={searchValue}
              maxlength={DEFAULT_MAX}
            />
          </div>
          <MNDataTableFilter
            categoryChkBoxList={availmentType}
            onFilterSubmitted={(data) => {
              setSelectedFilters(data);
            }}
            handleSelectedSort={(data) => {
              setSelectedSort(data);
            }}
          />
        </div>
      </>
      {dataTable.length ? (
        <>
          <div className="transaction-title-desc">
            <IonLabel className="transaction-title">
              Konsulta Encounters
            </IonLabel>
            <IonLabel className="transaction-desc">
              View your list of encounters below.
            </IonLabel>
          </div>

          {isMobile ? (
            <MNMobileDataTable
              columns={MemberEncountersMobileColumns}
              data={dummyData}
            />
          ) : (
            <MNDataTable
              columns={MemberEncountersColumns}
              data={dummyData}
              enableRowSelection={true}
              handleSelectedRow={handleRowSelection}
            />
          )}

          <MNTableFooterButton
            btnLabel="Show More"
            icon={<IonIcon src={add} />}
            iconSlot="start"
            handleOnClick={() => {
              handleLoadMoreData(dummyData);
            }}
          />

          <IonLabel className="data-last-update">
            Last updated: Oct 01 2024 12:45 PM
          </IonLabel>
        </>
      ) : (
        <RenderNoDataView />
      )}
    </div>
  );
};

export default EncountersTable;

import { useEffect, useMemo } from "react";
import "./DependentsTable.scss";
import { useMNTableUtil } from "../../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { IonLabel } from "@ionic/react";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { HealthGoalNoDataIcon } from "assets/index";
import { getMemberDependents } from "../../../../../services/kpp/members";
import { DependentsColumns, DependentsMobileColumns } from "./Columns";

const DependentsTable = () => {
  const breakpoint = useBreakpoint();
  const { dataTable, handleSetTableData, page, searchValue } = useMNTableUtil();

  const filter = useMemo(() => {
    console.info(searchValue);
    return {
      searchValue,
    };
  }, [searchValue]);

  const { data: dummyData } = useQuery({
    queryKey: ["GET_MEMBER_DEPENDENTS"],
    queryFn: async () => {
      const fetchData = await getMemberDependents({ params: filter });
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  useEffect(() => {
    // set it into empty array to hide dependent table for withou carespan
    if (dummyData) {
      // handleSetTableData(dummyData as []);
      handleSetTableData([]);
    }
  }, [dummyData]);

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={DependentsColumns} data={dataTable} />
    ) : (
      <MNMobileDataTable columns={DependentsMobileColumns} data={dataTable} />
    );
  };
  const emptyData = true; // todo: api integration and placeholder

  return (
    <div
      className={`member-dependents-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      {dataTable.length ? (
        <>
          <div className="dependents-title-desc">
            <IonLabel className="dependents-title">Dependents</IonLabel>
            <IonLabel className="dependents-desc">
              View your list of dependents below.
            </IonLabel>
          </div>

          {/* SHOW MORE */}
          <RenderTableView />

          <IonLabel className="data-last-update">
            Last updated: Oct 01 2024 12:45 PM
          </IonLabel>
        </>
      ) : (
        <MNNoDataAvailable
          icon={<HealthGoalNoDataIcon />}
          text="No dependents added."
          description="Once you add a dependent, their personal information and selected KPP will be displayed here."
        />
      )}
    </div>
  );
};

export default DependentsTable;

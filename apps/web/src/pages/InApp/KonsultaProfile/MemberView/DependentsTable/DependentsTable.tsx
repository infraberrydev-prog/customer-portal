import { useEffect } from "react";
import "./DependentsTable.scss";
import { useMNTableUtil } from "../../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { IonLabel } from "@ionic/react";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { HealthGoalNoDataIcon } from "assets/index";
import { DependentsColumns, DependentsMobileColumns } from "./Columns";
import { useAuthStore } from "../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { getMemberKppProfile } from "../../../../../services/kpp/members";
import { ViewKppDependentInformation } from "../../../../../types/User/users";
import dayjs from "dayjs";

const DependentsTable = () => {
  const breakpoint = useBreakpoint();
  const { dataTable, handleSetTableData, page } = useMNTableUtil();
  const [authUser] = useAuthStore((state) => [state.authUser], shallow);

  const { data: respKppProfile } = useQuery({
    queryKey: ["GET_MEMBER_KPP_PROFILE", authUser],
    queryFn: async () => {
      if (!authUser) return;
      const fetchData = await getMemberKppProfile({
        email: authUser?.userDetails.email,
      });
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
    const dependents =
      respKppProfile && respKppProfile?.konsulta.dependent
        ? (respKppProfile?.konsulta.dependent as ViewKppDependentInformation[])
        : [];
    handleSetTableData(dependents as []);
  }, [respKppProfile]);

  console.log("dataTable, page --- ", dataTable, page, respKppProfile);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={DependentsColumns} data={dataTable} />
    ) : (
      <MNMobileDataTable columns={DependentsMobileColumns} data={dataTable} />
    );
  };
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
            Last updated:&nbsp;
            {respKppProfile?.konsulta?.lastDateUpdated
              ? dayjs(respKppProfile?.konsulta?.lastDateUpdated).format(
                  "MMM DD YYYY hh:mm A"
                )
              : "--"}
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

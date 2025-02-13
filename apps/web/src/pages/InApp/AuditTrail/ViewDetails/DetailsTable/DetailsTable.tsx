import { IonLabel } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import "./DetailsTable.scss";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { AuditDetailsColumns } from "./Columns";
import { getAuditsDetailActions } from "../../../../../services/audit";

const DetailsTable = () => {
  // todo: API integration and data design - define the interface here once API is ready
  const { data } = useQuery({
    queryKey: ["GET_AUDITS_ACTIONS"],
    queryFn: async () => {
      const fetchData = await getAuditsDetailActions();
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  return (
    <div className="mn-flex column gap-16">
      <IonLabel>Showing total of 4 rows</IonLabel>
      <MNDataTable data={data ? data : []} columns={AuditDetailsColumns} />
    </div>
  );
};

export default DetailsTable;

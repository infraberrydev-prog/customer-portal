import { IonLabel } from "@ionic/react";
import "./DetailsTable.scss";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { AuditDetailsColumns } from "./Columns";
import { useAuditTrailStore } from "../../store";

const DetailsTable = () => {
  const { auditTrailDetailsTable } = useAuditTrailStore();

  return (
    <div className="mn-flex column gap-16">
      <IonLabel>Showing total of {auditTrailDetailsTable?.length} rows</IonLabel>
      <MNDataTable
        data={auditTrailDetailsTable ? auditTrailDetailsTable : []}
        columns={AuditDetailsColumns}
      />
    </div>
  );
};

export default DetailsTable;

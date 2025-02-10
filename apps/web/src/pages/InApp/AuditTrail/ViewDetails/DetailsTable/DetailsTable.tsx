import { IonLabel } from "@ionic/react";
import "./DetailsTable.scss";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { AuditDetailsColumns } from "./Columns";

const DetailsTable = () => {
  // todo: API integration and data design - define the interface here once API is ready
  const DUMMY_DATA = [
    {
      id: 1,
      formField: "Work Email Address",
      oldValue: null,
      newValue: "juandelacruz@gmail.com",
    },
    {
      id: 2,
      formField: "Work Email Address",
      oldValue: null,
      newValue: "+63 943 234 4583",
    },
    {
      id: 3,
      formField: "Position",
      oldValue: "Mechanic",
      newValue: "Smooth Operator",
    },
    {
      id: 4,
      formField: "Street Address",
      oldValue: "Phase 9 Package 8 Lot 12 Bagong Silang ",
      newValue: "224 Bukidon St., Bagong Jowa",
    },
  ];
  return (
    <div className="mn-flex column gap-16">
      <IonLabel>Showing total of 4 rows</IonLabel>
      <MNDataTable data={DUMMY_DATA} columns={AuditDetailsColumns} />
    </div>
  );
};

export default DetailsTable;

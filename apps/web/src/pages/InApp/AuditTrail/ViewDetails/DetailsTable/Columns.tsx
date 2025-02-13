import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../../components/Table/MNDataTable/MNDataTable";
import { iAuditTrailDetailsTable } from "../../../../../types/AuditTrail/audit";

export const AuditDetailsColumns: CustomColumnDef<iAuditTrailDetailsTable>[] = [
  {
    accessorKey: "formField",
    header: "Form Field",
    enableSorting: false,
    cell: ({ row }: CustomRow<iAuditTrailDetailsTable>) => (
      <div>
        <IonLabel>{row.original.formField}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "oldValue",
    header: "Old Value",
    enableSorting: false,
    cell: ({ row }: CustomRow<iAuditTrailDetailsTable>) => (
      <div>
        <IonLabel className={`${!row.original.oldValue && "lightGray"}`}>
          {row.original.oldValue || "N/A"}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "newValue",
    header: "New Value",
    enableSorting: false,
    cell: ({ row }: CustomRow<iAuditTrailDetailsTable>) => (
      <div>
        <IonLabel className={`${!row.original.newValue && "lightGray"}`}>
          {row.original.newValue || "N/A"}
        </IonLabel>
      </div>
    ),
  },
];

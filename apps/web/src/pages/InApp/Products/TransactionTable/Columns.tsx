import { IonButton, IonChip, IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../components/Table/MNDataTable/MNDataTable";
import { User } from "../../HealthCredits/HealthCredits";

export const UserColumns: CustomColumnDef<User>[] = [
  {
    accessorKey: "id",
    header: "ID",
    enableSorting: true,
    cell: ({ row }: CustomRow<User>) => (
      <div>
        <IonLabel>{row.original.id}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "name",
    header: "Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<User>) => (
      <div>
        <IonLabel>{row.original.name}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
    enableSorting: true,
    cell: ({ row }: CustomRow<User>) => (
      <div>
        <IonLabel>{row.original.email}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }: CustomRow<User>) => (
      <IonChip color={row.original.status === "active" ? "success" : "danger"}>
        <IonLabel>{row.original.status}</IonLabel>
      </IonChip>
    ),
    enableSorting: false,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }: CustomRow<User>) => (
      <IonButton
        onClick={() => {
          console.log(row.original.id);
        }}
      >
        {row.original.status === "active" ? "Deactivate" : "Activate"}
      </IonButton>
    ),
    enableSorting: false,
  },
];

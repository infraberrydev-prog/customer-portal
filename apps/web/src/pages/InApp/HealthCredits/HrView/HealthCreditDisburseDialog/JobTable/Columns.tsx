import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";

interface Job {
  name: string;
  position: string;
  amount: string;
}

export const JobColumns: CustomColumnDef<Job>[] = [
  {
    accessorKey: "name",
    header: "Employee",
    enableSorting: true,
    cell: ({ row }: CustomRow<Job>) => (
      <div>
        <IonLabel>{row.original.name || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "position",
    header: "Position",
    enableSorting: true,
    cell: ({ row }: CustomRow<Job>) => (
      <div>
        <IonLabel>{row.original.position || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount per Employee",
    enableSorting: true,
    cell: ({ row }: CustomRow<Job>) => (
      <div>
        <IonLabel>{row.original.amount}</IonLabel>
      </div>
    ),
  },
];

export const JobMobileColumns: MobileCustomColumnDef<Job>[] = [
  {
    Header: () => <div>Employee</div>,
    key: "name",
    hideLabel: true,
    Cell: ({ row }) => <div>{row.name}</div>,
  },
  {
    Header: () => <div>Position</div>,
    key: "position",
    hideLabel: true,
    Cell: ({ row }) => row.position && <div>{row.position}</div>,
  },
  {
    Header: () => <div>Amount per Employee</div>,
    key: "amount",
    Cell: ({ row }) => <div>{row.amount}</div>,
  },
];

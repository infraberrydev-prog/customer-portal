import {
  IonLabel,
} from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { IHealthConfigColumn } from "../HealthConfiguration";

export const TransactionsColumns: CustomColumnDef<IHealthConfigColumn>[] = [
  {
    accessorKey: "frequency",
    header: "Frequency",
    enableSorting: true,
    cell: ({ row }: CustomRow<IHealthConfigColumn>) => (
      <div>
        <IonLabel>{row.original.frequency || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "jobLevel",
    header: "Job Level",
    enableSorting: true,
    cell: ({ row }: CustomRow<IHealthConfigColumn>) => (
      <div>
        <IonLabel>{row.original.jobLevel}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "healthMonthlyBudget",
    header: "Monthly Health Budget per Employee",
    enableSorting: true,
    cell: ({ row }: CustomRow<IHealthConfigColumn>) => (
      <div>
        <IonLabel>{row.original.healthMonthlyBudget || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "healthYearlyBudget",
    header: "Yearly Health Budget per Employee",
    enableSorting: true,
    cell: ({ row }: CustomRow<IHealthConfigColumn>) => (
      <div>
        <IonLabel>{row.original.healthYearlyBudget || "N/A"}</IonLabel>
      </div>
    ),
  }
];

export const TransactionsMobileColumns: MobileCustomColumnDef<IHealthConfigColumn>[] =
  [
    {
      Header: () => <div>Frequency</div>,
      key: "frequency",
      hideLabel: true,
      Cell: ({ row }) => (
        <div>
          <IonLabel>{row.frequency}</IonLabel>
        </div>
      ),
    },
    {
      Header: () => <div>Job Level</div>,
      key: "jobLevel",
      hideLabel: true,
      Cell: ({ row }) => <div>{row.jobLevel}</div>,
    },
    {
      Header: () => <div>Monthly Health Budget per Employee</div>,
      key: "healthMonthlyBudget",
      hideLabel: true,
      Cell: ({ row }) => row.healthMonthlyBudget && <div>{row.healthMonthlyBudget}</div>,
    },
    {
      Header: () => <div>Yearly Health Budget per Employee</div>,
      key: "healthYearlyBudget",
      Cell: ({ row }) => row.healthYearlyBudget && <div>{row.healthYearlyBudget}</div>,
    }
  ];

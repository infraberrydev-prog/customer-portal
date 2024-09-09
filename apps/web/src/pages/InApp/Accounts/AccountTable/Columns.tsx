import { IonLabel, IonIcon } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { IAccountsColumn } from "../Accounts";
import ROUTES_URL from "routes/constants/routes";
import { Link } from "react-router-dom";
import { ellipsisVertical } from "ionicons/icons";

export const TransactionsColumns: CustomColumnDef<IAccountsColumn>[] = [
  {
    accessorKey: "name",
    header: "Employee Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <Link className="mn-link-style" to={ROUTES_URL.accounts.index}>
          <IonLabel>{row.original.name}</IonLabel>
        </Link>
      </div>
    ),
  },
  {
    accessorKey: "jobLevel",
    header: "Job Level",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel>{row.original.jobLevel}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "position",
    header: "Position",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel>{row.original.position || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "healthCreditBalance",
    header: "Health Credit Balance",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel>{row.original.healthCreditBalance || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel className={`mn-status-container ${row.original.status.toLocaleLowerCase()}`}>{row.original.status}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "",
    header: "Actions",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel  key={row.original.id}>
          <IonIcon src={ellipsisVertical} />
        </IonLabel>
      </div>
    ),
  },
];

export const TransactionsMobileColumns: MobileCustomColumnDef<IAccountsColumn>[] =
  [
    {
      Header: () => <div>Type</div>,
      key: "type",
      hideLabel: true,
      Cell: ({ row }) => <div>{row.name}</div>,
    },
    {
      Header: () => <div>Job Level</div>,
      key: "jobLevel",
      hideLabel: true,
      Cell: ({ row }) => <div>{row.jobLevel}</div>,
    },
    {
      Header: () => <div>Position</div>,
      key: "position",
      hideLabel: true,
      Cell: ({ row }) => row.position && <div>{row.position}</div>,
    },
    {
      Header: () => <div>Health Credit Balance</div>,
      key: "healthCreditBalance",
      hideLabel: true,
      Cell: ({ row }) =>
        row.healthCreditBalance && <div>{row.healthCreditBalance}</div>,
    },
    {
      Header: () => <div>Status</div>,
      key: "status",
      Cell: ({ row }) => <div>{row.status}</div>,
    },
    {
      Header: () => <div>Action</div>,
      key: "action",
      Cell: ({ row }) => <div key={row.id}></div>,
    },
  ];

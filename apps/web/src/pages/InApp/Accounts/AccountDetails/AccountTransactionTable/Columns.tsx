import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { AccountTransactions } from "../AccountDetails";

export const TransactionsColumns: CustomColumnDef<AccountTransactions>[] = [
  {
    accessorKey: "type",
    header: "Type",
    enableSorting: false,
    cell: ({ row }: CustomRow<AccountTransactions>) => (
      <div>
        <IonLabel>{row.original.type}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "transactionId",
    header: "Transaction ID",
    enableSorting: true,
    cell: ({ row }: CustomRow<AccountTransactions>) => (
      <div>
        <IonLabel>{row.original.transactionId}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "item",
    header: "Item",
    enableSorting: true,
    cell: ({ row }: CustomRow<AccountTransactions>) => (
      <div>
        <IonLabel>{row.original.item || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "merchant",
    header: "Merchant",
    enableSorting: true,
    cell: ({ row }: CustomRow<AccountTransactions>) => (
      <div>
        <IonLabel>{row.original.merchant || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    enableSorting: true,
    cell: ({ row }: CustomRow<AccountTransactions>) => (
      <div>
        <IonLabel>{row.original.amount}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "transactionDate",
    header: "Transaction Date",
    enableSorting: true,
    cell: ({ row }: CustomRow<AccountTransactions>) => (
      <div>
        <IonLabel>{row.original.transactionDate}</IonLabel>
      </div>
    ),
  },
];

export const TransactionsMobileColumns:MobileCustomColumnDef<AccountTransactions>[] = [
  {
    Header: () => <div>Type</div>,
    key: "type",
    hideLabel: true,
    Cell: ({ row }) => <div>{row.type}</div>,
  },
  {
    Header: () => <div>Transaction ID</div>,
    key: "transactionId",
    hideLabel: true,
    Cell: ({ row }) => <div>{row.transactionId}</div>,
  },
  {
    Header: () => <div>Item</div>,
    key: "item",
    hideLabel: true,
    Cell: ({ row }) => (row.item && <div>{row.item}</div>),
  },
  {
    Header: () => <div>Merchant</div>,
    key: "merchant",
    hideLabel: true,
    Cell: ({ row }) => (row.merchant && <div>{row.merchant}</div>),
  },
  {
    Header: () => <div>Amount</div>,
    key: "amount",
    Cell: ({ row }) => <div>{row.amount}</div>,
  },
  {
    Header: () => <div>Transaction Date</div>,
    key: "transactionDate",
    Cell: ({ row }) => <div>{row.transactionDate}</div>,
  },
];

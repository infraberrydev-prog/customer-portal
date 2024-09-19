import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { Transactions } from "../HrView";
import { useMNDialogStore as DialogStore } from "components/MNDialog/store";
import HealthCreditDisburseDialog from "../HealthCreditDisburseDialog/HealthCreditDisburseDialog";

export const TransactionsColumns: CustomColumnDef<Transactions>[] = [
  {
    accessorKey: "type",
    header: "Type",
    enableSorting: false,
    cell: ({ row }: CustomRow<Transactions>) => (
      <div>
        <IonLabel>{row.original.type}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "jobLevel",
    header: "Job Level",
    enableSorting: true,
    cell: ({ row }: CustomRow<Transactions>) => (
      <div>
        <IonLabel>{row.original.jobLevel || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "numberOfEmployee",
    header: "# of Employee",
    enableSorting: true,
    cell: ({ row }: CustomRow<Transactions>) => {
      const dialogStore = DialogStore();
      return (
        <div>
          {row.original.numberOfEmployee ? (
            <span
              onClick={() => {
                dialogStore.showDialog({
                  dialogComponent: <HealthCreditDisburseDialog />
                });
              }}
              className="mn-link-style"
            >
              <IonLabel>{row.original.numberOfEmployee || "N/A"}</IonLabel>
            </span>
          ) : (
            <IonLabel>N/A</IonLabel>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "referenceNumber",
    header: "Reference Number",
    enableSorting: true,
    cell: ({ row }: CustomRow<Transactions>) => (
      <div>
        <IonLabel>{row.original.referenceNumber || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: "Total Amount",
    enableSorting: true,
    cell: ({ row }: CustomRow<Transactions>) => (
      <div>
        <IonLabel>{row.original.amount}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "transactionDate",
    header: "Transaction Date",
    enableSorting: true,
    cell: ({ row }: CustomRow<Transactions>) => (
      <div>
        <IonLabel>{row.original.transactionDate}</IonLabel>
      </div>
    ),
  },
];

export const TransactionsMobileColumns: MobileCustomColumnDef<Transactions>[] =
  [
    {
      Header: () => <div>Type</div>,
      key: "type",
      hideLabel: true,
      Cell: ({ row }) => <div>{row.type}</div>,
    },
    {
      Header: () => <div>Job Level</div>,
      key: "jobLevel",
      Cell: ({ row }) => <div>{row.jobLevel}</div>,
    },
    {
      Header: () => <div># of Employee</div>,
      key: "numberOfEmployee",
      Cell: ({ row }) =>{
        const dialogStore = DialogStore();
        return (
          <div>
            {row.numberOfEmployee ? (
              <span
                onClick={() => {
                  dialogStore.showDialog({
                    dialogComponent: <HealthCreditDisburseDialog />
                  });
                }}
                className="mn-link-style"
              >
                <IonLabel>{row.numberOfEmployee || "N/A"}</IonLabel>
              </span>
            ) : (
              <IonLabel>N/A</IonLabel>
            )}
          </div>
        );
      },
    },
    {
      Header: () => <div>Reference Number</div>,
      key: "referenceNumber",
      Cell: ({ row }) =>
        row.referenceNumber && <div>{row.referenceNumber}</div>,
    },
    {
      Header: () => <div>Total Amount</div>,
      key: "amount",
      Cell: ({ row }) => <div>{row.amount}</div>,
    },
    {
      Header: () => <div>Transaction Date</div>,
      key: "transactionDate",
      Cell: ({ row }) => <div>{row.transactionDate}</div>,
    },
  ];

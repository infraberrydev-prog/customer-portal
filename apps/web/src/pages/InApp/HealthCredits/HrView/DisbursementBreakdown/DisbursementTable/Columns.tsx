import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useMNDialogStore as DialogStore } from "components/MNDialog/store";
import EmployeeUnderJobDialog from "../EmployeeUnderJobDialog/EmployeeUnderJobDialog";

export interface Disbursement {
  id: number;
  empNo: number;
  jobLevel: string;
  subTotal: string;
  amount: string;
}

export const DisbursementColumns: CustomColumnDef<Disbursement>[] = [
  {
    accessorKey: "jobLevel",
    header: "Job Level",
    enableSorting: true,
    cell: ({ row }: CustomRow<Disbursement>) => (
      <div>
        <IonLabel>{row.original.jobLevel || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "empNo",
    header: "# of Employees",
    enableSorting: false,
    cell: ({ row }: CustomRow<Disbursement>) => {
      const dialogStore = DialogStore();
      return (
        <div>
          <span
            onClick={() => {
              dialogStore.showDialog({
                dialogComponent: <EmployeeUnderJobDialog />,
              });
            }}
            className="mn-link-style"
          >
            {row.original.empNo}
          </span>
        </div>
      );
    },
  },

  {
    accessorKey: "amount",
    header: "Amount",
    enableSorting: true,
    cell: ({ row }: CustomRow<Disbursement>) => (
      <div>
        <IonLabel>{row.original.amount}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "subTotal",
    header: "Sub-total for Job Level",
    enableSorting: true,
    cell: ({ row }: CustomRow<Disbursement>) => (
      <div>
        <IonLabel>{row.original.subTotal}</IonLabel>
      </div>
    ),
  },
];

export const DisbursementMobileColumns: MobileCustomColumnDef<Disbursement>[] =
  [
    {
      Header: () => <div>Job Level</div>,
      key: "jobLevel",
      hideLabel: true,
      Cell: ({ row }) => <div>{row.jobLevel}</div>,
    },
    {
      Header: () => <div># of Employees</div>,
      key: "empNo",
      Cell: ({ row }) => {
        const dialogStore = DialogStore();
        return (
          <div>
            <span
              onClick={() => {
                dialogStore.showDialog({
                  dialogComponent: <EmployeeUnderJobDialog />,
                });
              }}
              className="mn-link-style"
            >
              {row.empNo}
            </span>
          </div>
        );
      },
    },
    {
      Header: () => <div>Amount per Employee</div>,
      key: "amount",
      Cell: ({ row }) => <div>{row.amount}</div>,
    },
    {
      Header: () => <div>Sub-total for Job Level</div>,
      key: "subTotal",
      Cell: ({ row }) => <div>{row.subTotal}</div>,
    },
  ];

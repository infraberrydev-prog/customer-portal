import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import { Link } from "react-router-dom";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { iReimbursementList } from "types/Reimbursement/Reimbursement";
import dayjs from "dayjs";

export const ReimbursementViewColumns: CustomColumnDef<iReimbursementList>[] = [
  {
    accessorKey: "memberName",
    header: "Member Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => {
      return (
        <Link
          className="mn-link-style"
          to={ROUTES_URL.reimbursement.viewDetails}
          state={{
            requestType: row.original.claimType,
            requestId: row.original.claimNumber,
            status: row.original.status,
          }}
        >
          <IonLabel>{row.original.memberName}</IonLabel>
        </Link>
      );
    },
  },
  {
    accessorKey: "accountType",
    header: "Account Type",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel>{row.original.accountType}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "claimNumber",
    header: "Claim Number",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel>{row.original.claimNumber}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "claimType",
    header: "Claim Type",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel>{row.original.claimType}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel>
          {row.original.amount
            ? `₱${Number(row.original.amount).toLocaleString()}`
            : "-"}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "dateOfRequest",
    header: "Date of Request",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel>
          {dayjs(row.original.dateOfRequest)
            .format("YYYY-MMM-DD")
            .toUpperCase()}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "dateOfAvailment",
    header: "Date of Availment",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        {/* <IonLabel>{row.original.dateOfAvailment}</IonLabel> */}
        <IonLabel>
          {dayjs(row.original.dateOfAvailment)
            .format("YYYY-MMM-DD")
            .toUpperCase()}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel
          className={`mn-status-container ${row.original.status.toLocaleLowerCase()}`}
        >
          {row.original.status}
        </IonLabel>
      </div>
    ),
  },
];

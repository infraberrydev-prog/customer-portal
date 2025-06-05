import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import { Link } from "react-router-dom";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { iReimbursementDetails } from "types/Reimbursement/Reimbursement";

export const ReimbursementViewColumns: CustomColumnDef<iReimbursementDetails>[] =
  [
    {
      accessorKey: "name",
      header: "Member Name",
      enableSorting: false,
      cell: ({ row }: CustomRow<iReimbursementDetails>) => {
        return (
          <Link
            className="mn-link-style"
            to={ROUTES_URL.reimbursementRequest.viewDetails}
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
      cell: ({ row }: CustomRow<iReimbursementDetails>) => (
        <div>
          <IonLabel>{row.original.accountType}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "claimNumber",
      header: "Claim Number",
      enableSorting: false,
      cell: ({ row }: CustomRow<iReimbursementDetails>) => (
        <div>
          <IonLabel>{row.original.claimNumber}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "claimType",
      header: "Claim Type",
      enableSorting: false,
      cell: ({ row }: CustomRow<iReimbursementDetails>) => (
        <div>
          <IonLabel>{row.original.claimType}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "amount",
      header: "Amount",
      enableSorting: false,
      cell: ({ row }: CustomRow<iReimbursementDetails>) => (
        <div>
          <IonLabel>{row.original.amount ? row.original.amount : "-"}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "dateRequest",
      header: "Date of Request",
      enableSorting: false,
      cell: ({ row }: CustomRow<iReimbursementDetails>) => (
        <div>
          <IonLabel>{row.original.dateOfRequest}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "dateAvailment",
      header: "Date of Availment",
      enableSorting: false,
      cell: ({ row }: CustomRow<iReimbursementDetails>) => (
        <div>
          <IonLabel>{row.original.dateOfAvailment}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      enableSorting: false,
      cell: ({ row }: CustomRow<iReimbursementDetails>) => (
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

import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import { Link } from "react-router-dom";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { iLoaDetails } from "types/Loa/Loa";

export const ViewLoaColumns: CustomColumnDef<iLoaDetails>[] = [
  {
    accessorKey: "name",
    header: "Member Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaDetails>) => {

      return (
        <Link
        className="mn-link-style"
        to={ROUTES_URL.loaRequest.viewDetails}
        state={{
          // requestType: row.original.claimType,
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
    cell: ({ row }: CustomRow<iLoaDetails>) => (
      <div>
        <IonLabel>{row.original.accountType}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "claimType",
    header: "Claim Type",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaDetails>) => (
      <div>
        <IonLabel>{row.original.claimType}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "claimNumber",
    header: "Claim Number",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaDetails>) => (
      <div>
        <IonLabel>{row.original.claimNumber}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "dateRequest",
    header: "Date of Request",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaDetails>) => (
      <div>
        <IonLabel>{row.original.dateOfRequest}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaDetails>) => (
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

import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { iReimbursementList } from "types/Reimbursement/Reimbursement";
import dayjs from "dayjs";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { formatToTitleCase } from "utils/lib/common";

export const ReimbursementViewColumns: CustomColumnDef<iReimbursementList>[] = [
  {
    accessorKey: "memberName",
    header: "Member Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => {
      const { goTo } = useNavigateAnimation();
      return (
        <div>
          <IonLabel
            className="mn-redirect-link"
            onClick={() => {
              goTo(
                ROUTES_URL.reimbursement.viewDetails.replace(
                  ":id",
                  row.original.reimbursementId.toString()
                )
              );
            }}
          >
            {formatToTitleCase(row.original.memberName)}
          </IonLabel>
        </div>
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
        <IonLabel>{row.original.claimNumber || "-"}</IonLabel>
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
    accessorKey: "phpAmount",
    header: "Amount in PHP",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel>
          {row.original.amount
            ? `₱${Number(row.original.amount).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`
            : "-"}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "usdAmount",
    header: "Amount in USD",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel>
          {row.original.amount
            ? `$${Number(row.original.amount).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`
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
            .format("DD-MMM-YYYY")
            .toUpperCase()}
        </IonLabel>
      </div>
    ),
  },
  // {
  //   accessorKey: "dateOfAvailment",
  //   header: "Date of Availment",
  //   enableSorting: false,
  //   cell: ({ row }: CustomRow<iReimbursementList>) => (
  //     <div>
  //       {/* <IonLabel>{row.original.dateOfAvailment}</IonLabel> */}
  //       <IonLabel>
  //         {dayjs(row.original.dateOfAvailment)
  //           .format("YYYY-MMM-DD")
  //           .toUpperCase()}
  //       </IonLabel>
  //     </div>
  //   ),
  // },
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

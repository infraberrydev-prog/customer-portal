import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { iReimbursementList } from "types/Reimbursement/Reimbursement";
import dayjs from "dayjs";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { formatCurrency, formatToTitleCase } from "utils/lib/common";

export const getReimbursementViewColumns = (
  showUsdColumn: boolean
): CustomColumnDef<iReimbursementList>[] => [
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
            onClick={() =>
              goTo(
                ROUTES_URL.reimbursement.viewDetails.replace(
                  ":id",
                  row.original.reimbursementId.toString()
                )
              )
            }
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
  //   {
  //     accessorKey: "dateOfAvailment",
  //     header: "Date of Availment",
  //     enableSorting: false,
  //     cell: ({ row }: CustomRow<iReimbursementList>) => (
  //       <div>
  //         {/* <IonLabel>{row.original.dateOfAvailment}</IonLabel> */}
  //         <IonLabel>
  //           {dayjs(row.original.dateOfAvailment)
  //             .format("YYYY-MMM-DD")
  //             .toUpperCase()}
  //         </IonLabel>
  //       </div>
  //     ),
  //   },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    cell: ({ row }: CustomRow<iReimbursementList>) => (
      <div>
        <IonLabel
          className={`mn-status-container ${row.original.status.toLowerCase()}`}
        >
          {row.original.status}
        </IonLabel>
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
          {formatCurrency(
            String(row.original.amount),
            false,
            row.original.currencyCode
          )}
        </IonLabel>
      </div>
    ),
  },
  ...(showUsdColumn
    ? [
        {
          accessorKey: "usdAmount",
          header: "Amount in USD",
          enableSorting: false,
          cell: ({ row }: CustomRow<iReimbursementList>) => (
            <div>
              <IonLabel>
                {formatCurrency(
                  String(row.original.amountForeign),
                  false,
                  row.original.currencyCodeForeign || "USD"
                )}
              </IonLabel>
            </div>
          ),
        },
      ]
    : []),
];

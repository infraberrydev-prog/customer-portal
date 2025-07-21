import { IonLabel } from "@ionic/react";
import ROUTES_URL from "routes/constants/routes";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { iLoaList } from "types/Loa/Loa";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import dayjs from "dayjs";
import { formatToTitleCase } from "utils/lib/common";
import { useLoaTableStore } from "./LoaTableStore";

export const ViewLoaColumns: CustomColumnDef<iLoaList>[] = [
  {
    accessorKey: "name",
    header: "Member Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaList>) => {
      const { goTo } = useNavigateAnimation();
      const { setRequestedForId } = useLoaTableStore();
      return (
        <div>
          <IonLabel
            className="mn-redirect-link"
            onClick={() => {
              setRequestedForId(row.original.requestedFor);
              goTo(
                ROUTES_URL.loa.viewDetails.replace(
                  ":id",
                  row.original.loaId.toString()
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
    cell: ({ row }: CustomRow<iLoaList>) => (
      <div>
        <IonLabel>{row.original.accountType}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "claimType",
    header: "Coverage Type",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaList>) => (
      <div>
        <IonLabel>{row.original.coverageType}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "loaNumber",
    header: "LOA Number",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaList>) => (
      <div>
        <IonLabel>{row.original.loaNumber}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "dateRequest",
    header: "Date of Request",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaList>) => (
      <div>
        <IonLabel>
          {dayjs(row.original.dateOfRequest)
            .format("DD-MMM-YYYY")
            .toUpperCase()}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    cell: ({ row }: CustomRow<iLoaList>) => {
      const loaStatus =
        row.original.status?.toLocaleLowerCase() === "for approval"
          ? "Submitted"
          : row.original.status?.toLocaleLowerCase() || "-";
      return (
        <div>
          <IonLabel
            // className={`mn-status-container ${row.original.status.toLocaleLowerCase()}`}
            className={`mn-status-container ${loaStatus}`}
          >
            {loaStatus}
          </IonLabel>
        </div>
      );
    },
  },
];

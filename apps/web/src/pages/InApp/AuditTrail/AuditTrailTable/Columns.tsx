import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../components/Table/MNDataTable/MNDataTable";
import { iAuditTrailViewTable } from "../../../../types/AuditTrail/audit";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";
import dayjs from "dayjs";

export const AuditTrailColumns: CustomColumnDef<iAuditTrailViewTable>[] = [
  {
    accessorKey: "user",
    header: "User",
    enableSorting: true,
    cell: ({ row }: CustomRow<iAuditTrailViewTable>) => (
      <div className="text-left">
        <IonLabel>
          <b>{row.original.name}</b>
          <br />
          {row.original.email}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "module",
    header: "Module",
    enableSorting: true,
    cell: ({ row }: CustomRow<iAuditTrailViewTable>) => {
      return (
        <div>
          <IonLabel>{row.original.module || "N/A"}</IonLabel>
        </div>
      );
    },
  },
  {
    accessorKey: "action",
    header: "Action",
    enableSorting: true,
    cell: ({ row }: CustomRow<iAuditTrailViewTable>) => (
      <div>
        <IonLabel>{row.original.action || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "info",
    header: "Information",
    enableSorting: true,
    cell: ({ row }: CustomRow<iAuditTrailViewTable>) => {
      const { goTo } = useNavigateAnimation();
      if (row.original.module === "Member Management") {
        if (
          row.original.action === "Add Members" ||
          row.original.action === "Delete Members"
        ) {
          return (
            <div className="text-left">
              <a
                href={row.original.download_link}
                className="download-report-link"
              >
                Download Report
              </a>
            </div>
          );
        } else if (row.original.action === "Update Member") {
          return (
            <div className="text-left">
              <IonLabel
                className={`${
                  row.original.id && "mn-redirect-link"
                }`}
                {...(row.original.id && {
                  onClick: () => {
                    if (row.original.id) {
                      const detailsURL = ROUTES_URL.auditTrail.details.replace(
                        ":id",
                        row.original.id.toString()
                      );
                      console.log("DETAILS URL --- ", detailsURL);
                      goTo(detailsURL);
                    }
                  },
                })}
              >
                View Details
              </IonLabel>
            </div>
          );
        }
      } else if (row.original.module === "Audit Trail") {
        // Filtered Data or All Data
        return <div className="text-left">Filtered Data</div>;
      } else if (row.original.module === "User Session") {
        return (
          <div className="text-left">
            <IonLabel>
              <b>Email: </b> {row.original.email}
            </IonLabel>
            <br />
            <IonLabel>
              <b>Mobile: </b> {row.original.mobile}
            </IonLabel>
          </div>
        );
      }
    },
  },
  {
    accessorKey: "ip",
    header: "IP Address",
    enableSorting: true,
    cell: ({ row }: CustomRow<iAuditTrailViewTable>) => (
      <div>
        <IonLabel>{row.original.ip_address}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "date",
    header: "Date and Time",
    enableSorting: true,
    cell: ({ row }: CustomRow<iAuditTrailViewTable>) => (
      <div>
        <IonLabel>
          {dayjs(row.original.timestamp).format("YYYY-MM-DD HH:mm:ss UTC")}
        </IonLabel>
      </div>
    ),
  },
];

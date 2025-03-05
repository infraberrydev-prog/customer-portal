import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { iAuditTrailViewTable } from "../../../../types/AuditTrail/audit";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";

export const AuditTrailColumns: CustomColumnDef<iAuditTrailViewTable>[] = [
  {
    accessorKey: "user",
    header: "User",
    enableSorting: true,
    cell: ({ row }: CustomRow<iAuditTrailViewTable>) => (
      <div
        className="text-left"
        dangerouslySetInnerHTML={{ __html: row.original.user }}
      />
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
      return (
        <div>
          <IonLabel
            className={`${row.original.auditDetailsId && "mn-redirect-link"}`}
            {...(row.original.auditDetailsId && {
              onClick: () => {
                if (row.original.auditDetailsId) {
                  const detailsURL = ROUTES_URL.auditTrail.details.replace(
                    ":id",
                    row.original.auditDetailsId.toString()
                  );
                  console.log("DETAILS URL --- ", detailsURL);
                  goTo(detailsURL);
                }
              },
            })}
          >
            {row.original.info}
          </IonLabel>
        </div>
      );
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
        <IonLabel>{row.original.timestamp}</IonLabel>
      </div>
    ),
  },
];

export const AuditTrailMobileColumns: MobileCustomColumnDef<iAuditTrailViewTable>[] =
  [
    {
      Header: () => <div>User</div>,
      key: "user",
      Cell: ({ row }) => (
        <div
          className="text-right"
          dangerouslySetInnerHTML={{ __html: row.user }}
        ></div>
      ),
    },
    {
      Header: () => <div>Module</div>,
      key: "module",
      Cell: ({ row }) => {
        return (
          <div>
            <IonLabel>{row.module || "N/A"}</IonLabel>
          </div>
        );
      },
    },
    {
      Header: () => <div>Action</div>,
      key: "action",
      Cell: ({ row }) => {
        return (
          <div>
            <IonLabel>{row.action || "N/A"}</IonLabel>
          </div>
        );
      },
    },
    {
      Header: () => <div>Ip Address</div>,
      key: "ip",
      Cell: ({ row }) => <div>{row.ip_address}</div>,
    },
    {
      Header: () => <div>Date and Time</div>,
      key: "date",
      Cell: ({ row }) => <div>{row.timestamp}</div>,
    },
  ];

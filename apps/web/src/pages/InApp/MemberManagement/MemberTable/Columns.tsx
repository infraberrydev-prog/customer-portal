import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
// import { GENDER_MAP, GenderType } from "types/Global/constants";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import MNActionCell, {
  iActionCellItem,
} from "components/Table/MNActionCell/MNActionCell";
import { iMemberManagementList } from "types/User/memberManagement";
import { MEMBER_STATUS_CONFIG } from "../../../../types/Global/constants";

export const MemberManagementColumns: CustomColumnDef<iMemberManagementList>[] =
  [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: false,
      cell: ({ row }: CustomRow<iMemberManagementList>) => {
        const { goTo } = useNavigateAnimation();
        return (
          <div>
            <IonLabel
              className="mn-redirect-link"
              onClick={() => {
                goTo(
                  ROUTES_URL.memberManagement.viewMember.replace(
                    ":id",
                    row.original.memberExternalId.toString()
                  )
                );
              }}
            >
              {row.original.name}
            </IonLabel>
          </div>
        );
      },
    },
    {
      accessorKey: "gender",
      header: "Gender",
      enableSorting: true,
      cell: ({ row }: CustomRow<iMemberManagementList>) => (
        <div>
          <IonLabel>
            {/* {GENDER_MAP[row.original.gender as GenderType] || "N/A"} */}
            {row.original.gender || "N/A"}
          </IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "birthDate",
      header: "Date of Birth",
      enableSorting: true,
      cell: ({ row }: CustomRow<iMemberManagementList>) => {
        return (
          <div>
            <IonLabel>{row.original.dateOfBirth || "N/A"}</IonLabel>
          </div>
        );
      },
    },
    {
      accessorKey: "mediflexId",
      header: "Mediflex ID",
      enableSorting: true,
      cell: ({ row }: CustomRow<iMemberManagementList>) => (
        <div>
          <IonLabel>{row.original.mediflexId || "N/A"}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      enableSorting: true,
      cell: ({ row }: CustomRow<iMemberManagementList>) => (
        <div>
          <IonLabel
            className={`mn-status-container ${row.original.status.toLocaleLowerCase()}`}
          >
            {row.original.status}
          </IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "actions",
      header: "Actions",
      enableSorting: true,
      cell: ({ row }: CustomRow<iMemberManagementList>) => {
        const { goTo } = useNavigateAnimation();
        console.log(row.original.status, MEMBER_STATUS_CONFIG.A.name);

        let btns: iActionCellItem[] = [];

        if (row.original.status === MEMBER_STATUS_CONFIG.I.name) {
          btns = [
            {
              label: "Edit",
              onClickFn: () => {
                goTo(
                  `${ROUTES_URL.memberManagement.viewMember.replace(
                    ":id",
                    row.original.memberExternalId.toString()
                  )}?redirectMode=edit`
                );
              },
            },
            {
              label: "Delete",
              onClickFn: () => {
                console.log("DELETE -- this --- ", row);
              },
            },
          ];
        } else if (
          row.original.status === MEMBER_STATUS_CONFIG.A.name ||
          row.original.status === MEMBER_STATUS_CONFIG.E.name
        ) {
          btns = [
            {
              label: "View",
              onClickFn: () => {
                goTo(
                  `${ROUTES_URL.memberManagement.viewMember.replace(
                    ":id",
                    row.original.memberExternalId.toString()
                  )}`
                );
              },
            },
          ];
        }
        // todo: temp disable - https://medilinknetwork.atlassian.net/browse/PHILG-2315
        return <MNActionCell btnActionItems={btns} disabled={true} />;
      },
    },
  ];

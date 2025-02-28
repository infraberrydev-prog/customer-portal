import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "components/Table/MNDataTable/MNDataTable";
import { GENDER_MAP, GenderType } from "types/Global/constants";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import MNActionCell from "components/Table/MNActionCell/MNActionCell";

export interface iCompanyMember {
  mediflexId: number;
  name: string;
  gender: string;
  status: string;
  birthDate: string;
}

export const MemberManagementColumns: CustomColumnDef<iCompanyMember>[] = [
  {
    accessorKey: "name",
    header: "Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<iCompanyMember>) => {
      const { goTo } = useNavigateAnimation();
      return (
        <div>
          <IonLabel
            className="mn-redirect-link"
            onClick={() => {
              goTo(
                ROUTES_URL.memberManagement.viewMember.replace(
                  ":id",
                  row.original.mediflexId.toString()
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
    cell: ({ row }: CustomRow<iCompanyMember>) => (
      <div>
        <IonLabel>
          {GENDER_MAP[row.original.gender as GenderType] || "N/A"}
        </IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "birthDate",
    header: "Date of Birth",
    enableSorting: true,
    cell: ({ row }: CustomRow<iCompanyMember>) => {
      return (
        <div>
          <IonLabel>{row.original.birthDate || "N/A"}</IonLabel>
        </div>
      );
    },
  },
  {
    accessorKey: "mediflexId",
    header: "Mediflex ID",
    enableSorting: true,
    cell: ({ row }: CustomRow<iCompanyMember>) => (
      <div>
        <IonLabel>{row.original.mediflexId || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: true,
    cell: ({ row }: CustomRow<iCompanyMember>) => (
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
    cell: ({ row }: CustomRow<iCompanyMember>) => {
      const { goTo } = useNavigateAnimation();
      return (
        <MNActionCell
          btnActionItems={[
            {
              label: "Edit",
              onClickFn: () => {
                goTo(
                  `${ROUTES_URL.memberManagement.viewMember.replace(
                    ":id",
                    row.original.mediflexId.toString()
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
          ]}
        />
      );
    },
  },
];

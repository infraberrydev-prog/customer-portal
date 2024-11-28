import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";

export interface iMemberEncounters {
  id: number;
  kppProvider: string;
  location: string;
  availmentType: string;
  availmentDate: string;
  availmentCost: number;
}

export const MemberEncountersColumns: CustomColumnDef<iMemberEncounters>[] = [
  {
    accessorKey: "id",
    header: "Encounter ID",
    enableSorting: false,
    cell: ({ row }: CustomRow<iMemberEncounters>) => (
      <div>
        <IonLabel>{row.original.id}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "kppProvider",
    header: "Konsulta Package Provider",
    enableSorting: true,
    cell: ({ row }: CustomRow<iMemberEncounters>) => (
      <div>
        <IonLabel>{row.original.kppProvider || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "location",
    header: "Location",
    enableSorting: true,
    cell: ({ row }: CustomRow<iMemberEncounters>) => {
      return (
        <div>
          <IonLabel>{row.original.location || "N/A"}</IonLabel>
        </div>
      );
    },
  },
  {
    accessorKey: "availmentType",
    header: "Availment Type",
    enableSorting: true,
    cell: ({ row }: CustomRow<iMemberEncounters>) => (
      <div>
        <IonLabel>{row.original.availmentType || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "availmentCost",
    header: "Availment cost",
    enableSorting: true,
    cell: ({ row }: CustomRow<iMemberEncounters>) => (
      <div>
        <IonLabel>{row.original.availmentCost}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "availmentDate",
    header: "Availment Date",
    enableSorting: true,
    cell: ({ row }: CustomRow<iMemberEncounters>) => (
      <div>
        <IonLabel>{row.original.availmentDate}</IonLabel>
      </div>
    ),
  },
];

export const MemberEncountersMobileColumns: MobileCustomColumnDef<iMemberEncounters>[] =
  [
    {
      Header: () => <div>Encounter ID</div>,
      key: "id",
      hideLabel: true,
      Cell: ({ row }) => <div>{row.id}</div>,
    },
    {
      Header: () => <div>Konsulta Package Provider</div>,
      key: "kppProvider",
      Cell: ({ row }) => <div>{row.kppProvider}</div>,
    },
    {
      Header: () => <div>Location</div>,
      key: "location",
      Cell: ({ row }) => {
        return (
          <div>
            <IonLabel>{row.location || "N/A"}</IonLabel>
          </div>
        );
      },
    },
    {
      Header: () => <div>Availment Type</div>,
      key: "availmentType",
      Cell: ({ row }) => row.availmentType && <div>{row.availmentType}</div>,
    },
    {
      Header: () => <div>Availment Cost</div>,
      key: "availmentCost",
      Cell: ({ row }) => <div>{row.availmentCost}</div>,
    },
    {
      Header: () => <div>Availment Date</div>,
      key: "availmentDate",
      Cell: ({ row }) => <div>{row.availmentDate}</div>,
    },
  ];

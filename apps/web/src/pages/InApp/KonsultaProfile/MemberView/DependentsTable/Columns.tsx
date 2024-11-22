import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";

export interface Dependents {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  extensionName: string;
  kppProvider: string;
  location: string;
  dependentType: string;
  registrationDate: string;
}

export const DependentsColumns: CustomColumnDef<Dependents>[] = [
  {
    accessorKey: "name",
    header: "Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<Dependents>) => (
      <div>
        <IonLabel>{`${row.original.firstName} ${row.original.middleName} ${row.original.lastName} ${row.original.extensionName}`}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "kppProvider",
    header: "Konsulta Package Provider",
    enableSorting: true,
    cell: ({ row }: CustomRow<Dependents>) => (
      <div>
        <IonLabel>{row.original.kppProvider || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "location",
    header: "location",
    enableSorting: true,
    cell: ({ row }: CustomRow<Dependents>) => (
      <div>
        <IonLabel>{row.original.location}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "dependentType",
    header: "Dependent Type",
    enableSorting: true,
    cell: ({ row }: CustomRow<Dependents>) => (
      <div>
        <IonLabel>{row.original.dependentType || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "registrationDate",
    header: "Registration Date",
    enableSorting: true,
    cell: ({ row }: CustomRow<Dependents>) => (
      <div>
        <IonLabel>{row.original.registrationDate}</IonLabel>
      </div>
    ),
  },
];

export const DependentsMobileColumns: MobileCustomColumnDef<Dependents>[] = [
  {
    Header: () => <div>Name</div>,
    key: "firstName",
    hideLabel: true,
    Cell: ({ row }) => (
      <div>
        {`${row.firstName} ${row.middleName} ${row.lastName} ${row.extensionName}`}
      </div>
    ),
  },
  {
    Header: () => <div>Konsulta Package Provider</div>,
    key: "kppProvider",
    hideLabel: true,
    Cell: ({ row }) => <div>{row.kppProvider}</div>,
  },
  {
    Header: () => <div>Location</div>,
    key: "location",
    Cell: ({ row }) => <div>{row.location}</div>,
  },
  {
    Header: () => <div>Dependent Type</div>,
    key: "dependentType",
    hideLabel: true,
    Cell: ({ row }) => row.dependentType && <div>{row.dependentType}</div>,
  },
  {
    Header: () => <div>Registration Date</div>,
    key: "registrationDate",
    Cell: ({ row }) => <div>{row.registrationDate}</div>,
  },
];

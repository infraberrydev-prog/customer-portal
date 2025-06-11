import { IonLabel } from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { ViewKppDependentInformation } from "../../../../../types/User/users";
import {
  DEPENDENT_STATUS_MAP,
  DEPENDENT_TYPE_MAP,
} from "../../../../../types/Global/constants";
import dayjs from "dayjs";
import "./DependentsTable.scss";
import { formatToTitleCase, formatToTitleCaseExtensionName } from "utils/lib/common";

export const DependentsColumns: CustomColumnDef<ViewKppDependentInformation>[] =
  [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: false,
      cell: ({ row }: CustomRow<ViewKppDependentInformation>) => (
        <div className="dep-name-col">
          <IonLabel>{`${row.original.first_name} ${
            row.original.middle_name ?? ""
          } ${row.original.lastname} ${row.original.suffix ?? ""}`}</IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "dependent_first_choice_provider_name",
      header: "Konsulta Package Provider",
      enableSorting: true,
      cell: ({ row }: CustomRow<ViewKppDependentInformation>) => (
        <div>
          <IonLabel>
            {row.original.dependent_first_choice_provider_name || "N/A"}
          </IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "dependent_first_choice_provider_location_name",
      header: "Location",
      enableSorting: true,
      cell: ({ row }: CustomRow<ViewKppDependentInformation>) => (
        <div>
          <IonLabel>
            {row.original.dependent_first_choice_provider_location_name}
          </IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "dependent_type",
      header: "Dependent Type",
      enableSorting: true,
      cell: ({ row }: CustomRow<ViewKppDependentInformation>) => (
        <div>
          <IonLabel>
            {DEPENDENT_TYPE_MAP[row.original.dependent_type] ||
              DEPENDENT_TYPE_MAP["MINOR"]}
          </IonLabel>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      enableSorting: true,
      cell: ({ row }: CustomRow<ViewKppDependentInformation>) => (
        <div>
          <div
            className={`dependent-status-tag ${
              row.original.status
                ? row.original.status.toLowerCase()
                : "pending"
            }`}
          >
            <IonLabel>
              {DEPENDENT_STATUS_MAP[row.original.status] ||
                DEPENDENT_STATUS_MAP["PENDING"]}
            </IonLabel>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "dateRegistered",
      header: "Registration Date",
      enableSorting: true,
      cell: ({ row }: CustomRow<ViewKppDependentInformation>) => (
        <div>
          <IonLabel>
            {dayjs(row.original.dateRegistered)
              .format("MMM DD, YYYY")
              .toString()}
          </IonLabel>
        </div>
      ),
    },
  ];

export const DependentsMobileColumns: MobileCustomColumnDef<ViewKppDependentInformation>[] =
  [
    {
      Header: () => <div>Name</div>,
      key: "first_name",
      Cell: ({ row }) => (
        <div className="kpp-dependent-name">
          {`${formatToTitleCase(row.first_name)} 
            ${formatToTitleCase(row.middle_name) ?? ""} 
            ${formatToTitleCase(row.lastname)} 
            ${formatToTitleCaseExtensionName(row.suffix) ?? ""
          }`}
        </div>
      ),
    },
    {
      Header: () => <div>Konsulta Package Provider</div>,
      key: "dependent_first_choice_provider_name",
      Cell: ({ row }) => (
        <div className="kpp-provider-name">
          {row.dependent_first_choice_provider_name}
        </div>
      ),
    },
    {
      Header: () => <div>Location</div>,
      key: "dependent_first_choice_provider_location_name",
      Cell: ({ row }) => (
        <div>{row.dependent_first_choice_provider_location_name}</div>
      ),
    },
    {
      Header: () => <div>Dependent Type</div>,
      key: "dependent_type",
      Cell: ({ row }) => (
        <div>{DEPENDENT_TYPE_MAP[row.dependent_type] || "N/A"}</div>
      ),
    },
    {
      Header: () => <div>Status</div>,
      key: "status",
      Cell: ({ row }) => (
        <div>
          <div
            className={`dependent-status-tag ${
              row.status ? row.status.toLowerCase() : "pending"
            } `}
          >
            <IonLabel>
              {DEPENDENT_STATUS_MAP[row.status] ||
                DEPENDENT_STATUS_MAP["PENDING"]}
            </IonLabel>
          </div>
        </div>
      ),
    },
    {
      Header: () => <div>Registration Date</div>,
      key: "dateRegistered",
      Cell: ({ row }) => (
        <div>{dayjs(row.dateRegistered).format("MMM DD, YYYY")}</div>
      ),
    },
  ];

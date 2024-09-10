import {
  IonLabel,
  IonIcon,
  IonList,
  IonItem,
  IonPopover,
  IonContent,
} from "@ionic/react";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../../components/Table/MNDataTable/MNDataTable";
import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { IAccountsColumn } from "../Accounts";
import ROUTES_URL from "routes/constants/routes";
import { Link } from "react-router-dom";
import { ellipsisVertical } from "ionicons/icons";
import { useMNDialogStore as DialogStore } from "components/MNDialog/store";
import AccountReactivateDeactivateDialog from "../AccountReactivateDeactivateDialog/AccountReactivateDeactivateDialog";

export const TransactionsColumns: CustomColumnDef<IAccountsColumn>[] = [
  {
    accessorKey: "name",
    header: "Employee Name",
    enableSorting: false,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <Link className="mn-link-style" to={ROUTES_URL.accounts.accountDetails}>
          <IonLabel>{row.original.name}</IonLabel>
        </Link>
      </div>
    ),
  },
  {
    accessorKey: "jobLevel",
    header: "Job Level",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel>{row.original.jobLevel}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "position",
    header: "Position",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel>{row.original.position || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "healthCreditBalance",
    header: "Health Credit Balance",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
      <div>
        <IonLabel>{row.original.healthCreditBalance || "N/A"}</IonLabel>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => (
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
    accessorKey: "",
    header: "Actions",
    enableSorting: true,
    cell: ({ row }: CustomRow<IAccountsColumn>) => {
      const dialogStore = DialogStore();
      return (
        <div>
          <IonIcon
            id={`action-trigger-${row.original.id}`}
            src={ellipsisVertical}
            className="account-table-acount"
            size="small"
          />
          <IonPopover
            trigger={`action-trigger-${row.original.id}`}
            triggerAction="click"
            className="account-action-popover"
            size="auto"
          >
            <IonContent>
              <IonList>
                <IonItem
                  button={true}
                  detail={false}
                  disabled={
                    row.original.status.toLocaleLowerCase() === "active"
                  }
                  onClick={() =>
                    dialogStore.showDialog({
                      dialogComponent: <AccountReactivateDeactivateDialog />,
                      hideCloseBtn: true,
                    })
                  }
                >
                  Reactivate
                </IonItem>
                <IonItem
                  button={true}
                  detail={false}
                  disabled={
                    row.original.status.toLocaleLowerCase() === "deactivated"
                  }
                  onClick={() =>
                    dialogStore.showDialog({
                      dialogComponent: <AccountReactivateDeactivateDialog />,
                      hideCloseBtn: true,
                    })
                  }
                >
                  Deactivate
                </IonItem>
              </IonList>
            </IonContent>
          </IonPopover>
        </div>
      );
    },
  },
];

export const TransactionsMobileColumns: MobileCustomColumnDef<IAccountsColumn>[] =
  [
    {
      Header: () => <div>Name</div>,
      key: "name",
      hideLabel: true,
      Cell: ({ row }) => (
        <div className="mn-mobile-data-header-menu">
          <Link className="mn-link-style" to={ROUTES_URL.accounts.accountDetails}>
            <IonLabel>{row.name}</IonLabel>
          </Link>
        </div>
      ),
      Actions: ({ row }) => {
        const dialogStore = DialogStore();
        return (
          <div>
            <IonIcon
              id={`action-trigger-${row.id}`}
              src={ellipsisVertical}
              className="account-table-acount"
              size="small"
            />
            <IonPopover
              trigger={`action-trigger-${row.id}`}
              triggerAction="click"
              className="account-action-popover"
              size="auto"
            >
              <IonContent>
                <IonList>
                  <IonItem
                    button={true}
                    detail={false}
                    disabled={row.status.toLocaleLowerCase() === "active"}
                    onClick={() =>
                      dialogStore.showDialog({
                        dialogComponent: <AccountReactivateDeactivateDialog />,
                        hideCloseBtn: true,
                      })
                    }
                  >
                    Reactivate
                  </IonItem>
                  <IonItem
                    button={true}
                    detail={false}
                    disabled={row.status.toLocaleLowerCase() === "deactivated"}
                    onClick={() =>
                      dialogStore.showDialog({
                        dialogComponent: <AccountReactivateDeactivateDialog />,
                        hideCloseBtn: true,
                      })
                    }
                  >
                    Deactivate
                  </IonItem>
                </IonList>
              </IonContent>
            </IonPopover>
          </div>
        );
      },
    },
    {
      Header: () => <div>Job Level</div>,
      key: "jobLevel",
      hideLabel: true,
      Cell: ({ row }) => <div>{row.jobLevel}</div>,
    },
    {
      Header: () => <div>Position</div>,
      key: "position",
      hideLabel: true,
      Cell: ({ row }) => row.position && <div>{row.position}</div>,
    },
    {
      Header: () => <div>Health Credit Balance</div>,
      key: "healthCreditBalance",
      Cell: ({ row }) =>
        row.healthCreditBalance && <div>{row.healthCreditBalance}</div>,
    },
    {
      Header: () => <div>Status</div>,
      key: "status",
      hideLabel: true,
      Cell: ({ row }) => (
        <div>
          <IonLabel
            className={`mn-status-container ${row.status.toLocaleLowerCase()}`}
          >
            {row.status}
          </IonLabel>
        </div>
      ),
    },
    {
      Header: () => <div>Action</div>,
      key: "action",
      Cell: ({ row }) => <div key={row.id}></div>,
    },
  ];

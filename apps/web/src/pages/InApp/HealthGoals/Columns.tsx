import { IonLabel } from "@ionic/react";
import { HealthGoal } from "./HealthGoals";
import {
  CustomColumnDef,
  CustomRow,
} from "../../../components/Table/MNDataTable/MNDataTable";
import ROUTES_URL from "routes/constants/routes";
import { Link } from "react-router-dom";


export const HealthGoalColumns: CustomColumnDef<HealthGoal>[] = [
  {
    accessorKey: "goal",
    header: "Health Goal",
    enableSorting: true,
    cell: ({ row }: CustomRow<HealthGoal>) => {
      return (
        <Link
          className="mn-link-style"
          to={ROUTES_URL.healthGoals.viewHealthGoal}
        >
          <IonLabel>{row.original.goal}</IonLabel>
        </Link>
      );
    },
  },
  {
    accessorKey: "type",
    header: "Health Goal Type",
    enableSorting: false,
    cell: ({ row }: CustomRow<HealthGoal>) => (
      <div>
        <IonLabel>{row.original.type}</IonLabel>
      </div>
    ),
  },
];

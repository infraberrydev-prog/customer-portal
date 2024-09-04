import { useEffect, useMemo } from "react";
import { IonIcon } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { addOutline } from "ionicons/icons";
import ROUTES_URL from "routes/constants/routes";
import "./HealthGoals.scss";
import { useHeaderStore } from "stores/global/header";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import { useBreakpoint } from "../../../utils/global";
import HealthProfile from "./HealthProfile/HealthProfile";
import { HealthGoalNoDataIcon } from "assets/index";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import HealthGoalMobileListView from "./HealthGoalMobileListView/HealthGoalMobileListView";
import { HealthGoalColumns } from "./Columns";
const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.healthGoals.index, text: "Health Goals" },
];
export interface HealthGoal {
  goal: string;
  type: string;
}

const HealthGoals = () => {
  const { goTo } = useNavigateAnimation();
  const { setBreadcrumbsItems } = useHeaderStore();
  const breakpoint = useBreakpoint();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  const data: HealthGoal[] = useMemo(
    () => [
      {
        goal: "Improve muscle mass by weight training for 1 month",
        type: "Physical fitness",
      },
      {
        goal: "Reach 10k steps daily for 2 months",
        type: "Physical fitness",
      },
      {
        goal: "Get a blood test",
        type: "Lifestyle",
      },
    ],
    []
  );

  const HealthGoalListView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={HealthGoalColumns} data={data} />
    ) : (
      <HealthGoalMobileListView list={data} />
    );
  };

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`health-goals-page ${breakpoint}`}>
          <MNBreadcrumbs />
          <HealthProfile />
          <div className="hg-table-ctnr mn-card secondary mn-bd-color">
            <div
              className={`health-goal-header ${
                data.length ? "has-data" : "no-data"
              }`}
            >
              <div className="hp-title">
                {data.length != 0 &&
                  "View and edit your latest Health Goals below."}
              </div>
              <div className="hg-actions">
                <MNButton
                  onClick={() => goTo(ROUTES_URL.healthGoals.addHealthGoal)}
                  children={
                    <>
                      <IonIcon src={addOutline} />
                      Add Health Goal
                    </>
                  }
                />
              </div>
            </div>
            {data.length ? (
              <HealthGoalListView />
            ) : (
              <div className="hp-no-data">
                <div className="hp-no-data-content">
                  <HealthGoalNoDataIcon />
                  <div className="no-data-title">
                    No health goals have been added yet.
                  </div>
                  <div className="no-data-desc">
                    Once you add your health goals, they will appear here.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthGoals;

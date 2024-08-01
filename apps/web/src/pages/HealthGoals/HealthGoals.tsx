import { useEffect } from "react";
import ROUTES_URL from "../../routes/constants/routes";
import "./HealthGoals.scss";
import { useHeaderStore } from "../../stores/global/header";
import MNPageNavAnimation from "../../components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "../../components/forms/MNBreadcrumbs/MNBreadcrumbs";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.healthGoals.index, text: "Health Goals" },
];

const HealthGoals = () => {
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  return (
    <MNPageNavAnimation>
      <MNBreadcrumbs />
      <div className="health-goals-page">
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthGoals;

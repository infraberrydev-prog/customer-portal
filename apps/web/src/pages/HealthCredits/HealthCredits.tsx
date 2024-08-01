import { useEffect } from "react";
import "./HealthCredits.scss";
import { useHeaderStore } from "../../stores/global/header";
import ROUTES_URL from "../../routes/constants/routes";
import MNPageNavAnimation from "../../components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "../../components/forms/MNBreadcrumbs/MNBreadcrumbs";

const BREADCRUMBS_ITEMS = [{ url: ROUTES_URL.healthCredits.index, text: "Health Credits" }];
const HealthCredits = () => {
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);
  return (
    <MNPageNavAnimation>
      <MNBreadcrumbs />
      <div className="health-credits-page">
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthCredits;

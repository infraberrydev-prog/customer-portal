import { useEffect } from "react";
import { useHeaderStore } from "../../stores/global/header";
import "./Home.scss";
import ROUTES_URL from "../../routes/constants/routes";
import MNPageNavAnimation from "../../components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "../../components/forms/MNBreadcrumbs/MNBreadcrumbs";

const BREADCRUMBS_ITEMS = [{ url: ROUTES_URL.home.index, text: "Home" }];
const Home = () => {
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);
  return (
    <MNPageNavAnimation>
      <MNBreadcrumbs />
      <div className="home-welcome">
        Welcome to
        <span className="project-name">{`Customer Portal`}</span>
      </div>
    </MNPageNavAnimation>
  );
};

export default Home;

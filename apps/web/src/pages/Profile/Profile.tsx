import { useEffect } from "react";
import "./Profile.scss";
import { useHeaderStore } from "../../stores/global/header";
import ROUTES_URL from "../../routes/constants/routes";
import MNPageNavAnimation from "../../components/MNPageNavAnimation/MNPageNavAnimation";

const BREADCRUMBS_ITEMS = [{ url: ROUTES_URL.profile.index, text: "Profile" }];
const Profile = () => {
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);
  return (
    <MNPageNavAnimation>
      <div className="profile-page">
        <>Profile</>
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;

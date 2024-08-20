import { useEffect } from "react";
import "./Profile.scss";
import { useHeaderStore } from "../../../stores/global/header";
import ROUTES_URL from "../../../routes/constants/routes";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "../../../utils/global";
import UserInfo from "./UserInfo/UserInfo";
import ResetPasswordForm from "../../../components/MNResetPasswordForm/MNResetPasswordForm";

const BREADCRUMBS_ITEMS = [{ url: ROUTES_URL.profile.index, text: "Profile" }];
const Profile = () => {
  const { setBreadcrumbsItems } = useHeaderStore();
  const breakpoint = useBreakpoint();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);
  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint} profile-page`}>
        <div className="profile-title-description">
          <IonLabel className="profile-title-page">Profile</IonLabel>
          <IonLabel className="profile-description-page">
            Edit your personal details below.
          </IonLabel>
        </div>
        <UserInfo />
        <ResetPasswordForm type="change" />
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;

import { useEffect } from "react";
import "./Profile.scss";
import { useHeaderStore } from "../../../stores/global/header";
import ROUTES_URL from "../../../routes/constants/routes";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "../../../utils/global";
import UserInfo from "./UserInfo/UserInfo";
import ResetPasswordForm from "../../../components/MNResetPasswordForm/MNResetPasswordForm";
import { useAuthStore } from "stores/global/auth";
import { shallow } from "zustand/shallow";
import { isEmpty } from "lodash";

const BREADCRUMBS_ITEMS = [{ url: ROUTES_URL.profile.index, text: "Profile" }];
const Profile = () => {
  const { setBreadcrumbsItems } = useHeaderStore();
  const breakpoint = useBreakpoint();

  const [authUser, userKppProfile] = useAuthStore(
    (store) => [store.authUser, store.userKppProfile],
    shallow
  );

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
          {!isEmpty(userKppProfile) && (
            <IonLabel className="profile-kpp-note">
              Note: Updating your personal details will only affect your{" "}
              <b>MediFlex</b> profile. To update your Konsulta information, log
              in to{" "}
              <span
                className="profile-kpp-redirect"
                onClick={() => {
                  window.open(
                    "https://memberinquiry.philhealth.gov.ph/member/",
                    "newTab"
                  );
                }}
              >
                PhilHealth member portal
              </span>
              .
            </IonLabel>
          )}
        </div>
        <UserInfo />
        <ResetPasswordForm
          type={"change"}
          emailAddress={authUser?.userDetails.email || ""}
        />
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;

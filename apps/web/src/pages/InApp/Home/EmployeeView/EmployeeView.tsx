import { IonLabel } from "@ionic/react";
import { useAuthStore } from "../../../../stores/global/auth";
import "./EmployeeView.scss";
import HomeBanner from "./HomeBanner/HomeBanner";
import { startCase } from "lodash";
import ROUTES_URL from "../../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "../../../../utils/global";
import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
import PartnersWidget from "./PartnersWidget/PartnersWidget";

const HOME_OPTIONS = [
  {
    title: "View your Health Goals",
    message: "Track and manage your health objectives",
    url: ROUTES_URL.healthGoals.index,
  },
  {
    title: "Browse Products",
    message: "Explore our range of products and services",
    url: ROUTES_URL.products.index,
  },
  {
    title: "Edit Profile",
    message: "Update your personal information",
    url: ROUTES_URL.profile.index,
  },
];

const EmployeeView = () => {
  const { authUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();

  return (
    <div className={`employee-home ${breakpoint}`}>
      <HomeBanner />

      <div className="employee-welcome-options">
        <div className="employee-welcome-ctnr">
          <IonLabel className="welcome-greetings">{`Hi, ${
            authUser && startCase(authUser.userDetails.firstName)
          }!`}</IonLabel>
          <IonLabel className="welcome-msg">
            How can we help you today?
          </IonLabel>
        </div>
        <div className="employee-options mn-card secondary mn-bd-color">
          {HOME_OPTIONS.map((option, index) => (
            <div className="employee-option" key={index}>
              <IonLabel
                className="option-title"
                onClick={() => {
                  goTo(option.url);
                }}
              >
                {option.title}
              </IonLabel>
              <IonLabel className="option-msg">{option.message}</IonLabel>
            </div>
          ))}
        </div>

        <HealthGoalsWidget />
        <PartnersWidget />
      </div>
    </div>
  );
};

export default EmployeeView;

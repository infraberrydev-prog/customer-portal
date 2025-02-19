import { IonLabel, IonImg } from "@ionic/react";
import { useAuthStore } from "../../../../stores/global/auth";
import "./EmployeeView.scss";
import HomeBanner from "./HomeBanner/HomeBanner";
import { startCase } from "lodash";
import ROUTES_URL from "../../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "../../../../utils/global";
// import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
// import PartnersWidget from "./PartnersWidget/PartnersWidget";
import NonMemberView from "pages/InApp/KonsultaProfile/NonMemberView/NonMemberView";
import mediflexCard from "assets/banners/mediflexCard.png";
import fxLogo from "assets/genericPNG/FXManufacturingLogo.png";
import QRCode from "assets/genericPNG/MediflexQR.png";
import ReactMarkdown from "react-markdown";

const HOME_OPTIONS = [
  {
    title: "Verify Your IDs",
    // message: "Track and manage your health objectives",
    url: ROUTES_URL.healthGoals.index,
  },
  {
    title: "View Your \n\n Linked IDs",
    // message: "Explore our range of products and services",
    url: ROUTES_URL.products.index,
  },
  {
    title: "View Your \n\n Profile Information",
    // message: "Update your personal information",
    url: ROUTES_URL.profile.index,
  },
];

const EmployeeView = () => {
  const { authUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();

  return (
    <div className={`employee-home ${breakpoint}`}>
      <div className="employee-welcome-options">
        <div className="employee-welcome-ctnr">
          <IonLabel className="welcome-greetings">{`Hi, ${
            authUser && startCase(authUser.userDetails.firstName)
          }!`}</IonLabel>
          <IonLabel className="welcome-msg">
            How can we help you today?
          </IonLabel>
        </div>
        <div className="card-container">
          <div className="mediflex-card-content">
            <IonImg className="mdeflex-img-bg" src={mediflexCard} />
            <IonImg className="mdeflex-img-company" src={fxLogo} />
            <IonLabel className="member-name">Juan S. Dela Cruz</IonLabel>
            <IonLabel className="member-id">**** **** **** 0098</IonLabel>
            <div className="qr-container">
              <IonImg className="mdeflex-img-qr" src={QRCode} />
            </div>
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
                  {breakpoint != "mobile" && breakpoint != "tablet" ? (
                    <ReactMarkdown>{option.title}</ReactMarkdown>
                  ) : (
                    option.title
                  )}
                </IonLabel>
                {/* <IonLabel className="option-msg">{option?.message}</IonLabel> */}
              </div>
            ))}
          </div>
        </div>
        <HomeBanner />
        <NonMemberView />

        {/* <HealthGoalsWidget />
        <PartnersWidget /> */}
      </div>
    </div>
  );
};

export default EmployeeView;

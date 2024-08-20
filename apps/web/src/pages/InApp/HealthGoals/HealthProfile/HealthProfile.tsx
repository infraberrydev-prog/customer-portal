import { useBreakpoint } from "utils/global";
import "./HealthProfile.scss";
import { removeOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";


interface iHealthProfile {
  height?: string;
  weight?: string;
  bmi?: string;
  bloodPressure?: string;
  bloodSugar?: string;
  totalCholesterol?: string;
}

const HealthProfile = () => {
  const breakpoint = useBreakpoint();

  const profileData: iHealthProfile = {
    height: "165 cm",
    weight: "120 lbs",
    bmi: "20.0",
    bloodPressure: "120/80 mmHg",
    bloodSugar: "90 mg/dL",
    totalCholesterol: "180 mg/dL",
  };

  return (
    <div className={`health-profile-container ${breakpoint}`}>
      <p className="hp-title">Your health profile as of last update:</p>
      <div className="health-profile-content">
        <div className="hp-item">
          <div className="hp-item-label">Height</div>
          <div className="hp-item-value">{profileData.height || <IonIcon src={removeOutline} />}</div>
        </div>
        <div className="hp-item">
          <div className="hp-item-label">Weight</div>
          <div className="hp-item-value">{profileData.weight || <IonIcon src={removeOutline} />}</div>
        </div>
        <div className="hp-item">
          <div className="hp-item-label">BMI</div>
          <div className="hp-item-value">{profileData.bmi || <IonIcon src={removeOutline} />}</div>
        </div>
        <div className="hp-item">
          <div className="hp-item-label">Blood Pressure</div>
          <div className="hp-item-value">{profileData.bloodPressure || <IonIcon src={removeOutline} />}</div>
        </div>
        <div className="hp-item">
          <div className="hp-item-label">Blood Sugar</div>
          <div className="hp-item-value">{profileData.bloodSugar || <IonIcon src={removeOutline} />}</div>
        </div>
        <div className="hp-item">
          <div className="hp-item-label">Total Cholesterol</div>
          <div className="hp-item-value">{profileData.totalCholesterol || <IonIcon src={removeOutline} />}</div>
        </div>
      </div>
    </div>
  );
};

export default HealthProfile;

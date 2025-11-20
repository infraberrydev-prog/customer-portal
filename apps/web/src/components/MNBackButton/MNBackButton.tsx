import { FC } from "react";
import "./MNBackButton.scss";
import { arrowBack } from "ionicons/icons";
import { IonIcon, IonLabel } from "@ionic/react";
import { useNavigateAnimation } from "../../utils/hooks/useNavigateAnimation";

interface iGLButton {
  label: string;
  backUrl?: string;
  onClick?: () => void;
}

const MNBackButton: FC<iGLButton> = ({ label, backUrl, onClick }) => {
  const { goTo } = useNavigateAnimation();
  const handleNavigateBack = () => {
    if (onClick) {
      onClick();
      return;
    }
    goTo(backUrl ?? -1, -1);
  };
  return (
    <button className="mn-back-btn" onClick={handleNavigateBack}>
      <IonIcon className="mn-back-icon" src={arrowBack} slot="start" />
      <IonLabel slot="end">{label}</IonLabel>
    </button>
  );
};

export default MNBackButton;

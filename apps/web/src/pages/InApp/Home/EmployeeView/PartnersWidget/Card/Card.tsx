import { IonImg, IonLabel } from "@ionic/react";
import "./Card.scss";
import { MNButton } from "../../../../../../components/MNButton/MNButton";
import { FC } from "react";

interface iCard {
  logoUrl: string;
  name: string;
  category: string;
  handleOnClick: () => void;
}

const Card: FC<iCard> = ({ logoUrl, name, category, handleOnClick }) => {
  return (
    <div className="partner-card mn-card secondary mn-bd-color mn-flex column gap-8">
      <IonImg className="card-img" src={logoUrl} />
      <div className="card-contents">
        <IonLabel className="card-name bold mn-font-m">{name}</IonLabel>
        <IonLabel className="card-category dark medium">{category}</IonLabel>
        <MNButton fill="outline" className="avail-btn" onClick={handleOnClick}>
          Avail Service Now
        </MNButton>
      </div>
    </div>
  );
};

export default Card;

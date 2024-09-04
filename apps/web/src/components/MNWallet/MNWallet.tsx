import { IonButton, IonIcon, IonInput, IonItem, IonLabel, } from "@ionic/react";
import "./MNWallet.scss";
import {
  FC,
  useEffect,
  useState,
} from "react";
import { WalletIcon } from "../../assets";
import { eyeOffOutline, eyeOutline } from "ionicons/icons";
import { useAuthStore } from "../../stores/global/auth";
import { formatCurrency } from "utils/lib/common";

const MNWallet: FC = () => {
  const { pageView } = useAuthStore();
  const [walletValue, setWalletValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  useEffect(() => {
    setWalletValue(10000);
  }, []);
  return (
    <IonItem className={`mn-nav-wallet ${pageView}`} lines="none">
      <IonLabel>
        <WalletIcon className="mn-wallet-icon" />
      </IonLabel>
      <IonInput
        className="mn-wallet-input"
        mode="ios"
        value={formatCurrency(walletValue.toString())}
        type={isVisible ? "text" : "password"}
        readonly={true}
      />
      <IonButton
        fill="clear"
        color="medium"
        slot="end"
        onClick={toggleVisibility}
      >
        <IonIcon
          className="mn-wallet-icon"
          icon={isVisible ? eyeOutline : eyeOffOutline}
        />
      </IonButton>
    </IonItem>
  );
};

export default MNWallet;

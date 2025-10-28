import { IonIcon } from "@ionic/react";
import { warningOutline } from "ionicons/icons";
import { shallow } from "zustand/shallow";

import MNBannerInfo from "components/MNBannerInfo/MNBannerInfo";

import { useTransactionFormStore } from "../transactionFormStore";

import "./PendingBanner.scss";

const PendingBanner = () => {
  const [order] = useTransactionFormStore((store) => [store.order], shallow);

  return (
    <div className="pending-banner-container">
      <MNBannerInfo
        icon={<IonIcon src={warningOutline} className="banner-icon" />}
        message={
          <>
            You haven’t completed the checkout process for this item/s. Order
            will close in <span className="timer">{order.timer}</span>
          </>
        }
        status="warning"
      />
    </div>
  );
};

export default PendingBanner;

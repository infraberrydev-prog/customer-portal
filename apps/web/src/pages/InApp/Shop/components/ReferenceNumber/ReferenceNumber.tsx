import { IonLabel } from "@ionic/react";
import { GiftIcon, TagIcon } from "assets/index";

import "./ReferenceNumber.scss";

interface ReferenceNumberProps {
  refNo: number;
  orderType: number;
  customClass?: string;
}

const ReferenceNumber = ({
  refNo,
  orderType,
  customClass = "mn-text no-weight-16 bold",
}: ReferenceNumberProps) => {
  return (
    <IonLabel className={`shop__ref-number-label mn-ellipsis ${customClass}`}>
      <span className="shop__ref-number-icon">
        {orderType === 0 ? <TagIcon /> : <GiftIcon />}
      </span>
      <span className="mn-ellipsis">{`#${refNo}`}</span>
    </IonLabel>
  );
};

export default ReferenceNumber;

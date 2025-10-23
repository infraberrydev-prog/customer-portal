import React from "react";
import "./MNBannerInfo.scss";
import { useBreakpoint } from "utils/global";
import { IonLabel } from "@ionic/react";

export interface MNBannerInfoProps {
  icon?: React.ReactNode;
  message: string | React.ReactNode;
  status: "warning" | "info" | "success";
}

const MNBannerInfo: React.FC<MNBannerInfoProps> = ({
  icon,
  message,
  status,
}) => {
  const breakpoint = useBreakpoint();
  return (
    <div className={`banner-container ${status} ${breakpoint}`}>
      <div className="banner-content-container mn-flex row item-center gap-16">
        {icon}
        <IonLabel className="banner-message">{message}</IonLabel>
      </div>
    </div>
  );
};

export default MNBannerInfo;

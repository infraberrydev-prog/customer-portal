import React, { FC } from "react";
import { MNButton } from "../../MNButton/MNButton";
import { IonLabel } from "@ionic/react";
import "./MNTableFooterButton.scss";

interface iMNTableFooterButton {
  handleOnClick: () => void;
  btnLabel: string;
  icon?: React.ReactNode;
  iconSlot?: "start" | "end";
  className?: string;
  disabled?: boolean;
}

const MNTableFooterButton: FC<iMNTableFooterButton> = ({
  handleOnClick,
  btnLabel,
  icon,
  iconSlot,
  className,
  disabled,
}) => {
  return (
    <MNButton
      disabled={disabled}
      fill="outline"
      className={`mn-table-footer-btn ${className ?? ""}`}
      onClick={handleOnClick}
    >
      <div className="mn-table-footer-btn-ctnr -mn-flex gap-16">
        {icon && iconSlot === "start" && icon}
        <IonLabel>{btnLabel}</IonLabel>
        {icon && iconSlot === "end" && icon}
      </div>
    </MNButton>
  );
};

export default MNTableFooterButton;

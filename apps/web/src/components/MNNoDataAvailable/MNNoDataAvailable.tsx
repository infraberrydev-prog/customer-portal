import { ReactNode } from "react";
import "./MNNoDataAvailable.scss";
import { MNButton } from "components/MNButton/MNButton";
import { IonLabel } from "@ionic/react";
import { LoaSidebarIcon } from "assets/index";
interface iProps {
  icon?: ReactNode;
  text: string;
  description?: string;
  className?: string;
  isLoaReimbursement?: boolean;
}
const MNNoDataAvailable = ({
  icon,
  text,
  description,
  className,
  isLoaReimbursement,
}: iProps) => {
  return (
    <div className={`mn-no-data-available ${className ?? ""}`}>
      <div className="mn-no-data-available-content">
        {icon && icon}
        <div
          className={`mn-no-data-available-title ${
            isLoaReimbursement && "isLoaReimbursement"
          }`}
        >
          {text}
        </div>
        {description && (
          <div className="mn-no-data-available-desc">{description}</div>
        )}
        {isLoaReimbursement && (
          <MNButton
            className="primary request-loa"
            fill="outline"
            size="medium"
          >
            <LoaSidebarIcon className="loa-sidebar-icon" />
            <IonLabel className="previous-text">Request LOA</IonLabel>
          </MNButton>
        )}
      </div>
    </div>
  );
};

export default MNNoDataAvailable;

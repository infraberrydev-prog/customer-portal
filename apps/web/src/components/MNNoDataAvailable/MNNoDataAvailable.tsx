import { ReactNode } from "react";
import "./MNNoDataAvailable.scss";
import { MNButton } from "components/MNButton/MNButton";
import { IonLabel } from "@ionic/react";
import { LoaSidebarIcon, ReimbursementSidebarIcon } from "assets/index";
interface iProps {
  icon?: ReactNode;
  text: string;
  description?: string;
  className?: string;
  isLoaReimbursement?: boolean;
  isLoa?: boolean;
}
const MNNoDataAvailable = ({
  icon,
  text,
  description,
  className,
  isLoaReimbursement,
  isLoa,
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
            {isLoa ? (
              <LoaSidebarIcon className="loa-sidebar-icon" />
            ) : (
              <ReimbursementSidebarIcon className="reimbursement-sidebar-icon" />
            )}
            <IonLabel className="previous-text">
              {isLoa ? "Request LOA" : "Request Reimbursement"}
            </IonLabel>
          </MNButton>
        )}
      </div>
    </div>
  );
};

export default MNNoDataAvailable;

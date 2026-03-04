import { ReactNode } from "react";
import "./MNNoResultsAvailable.scss";

interface iProps {
  icon?: ReactNode;
  text: string;
  description?: string;
  className?: string;
  isLoaReimbursement?: boolean;
  addButton?: ReactNode;
}
const MNNoResultsAvailable = ({
  icon,
  text,
  description,
  className,
  isLoaReimbursement,
  addButton,
}: iProps) => {
  return (
    <div className={`mn-no-results-available ${className ?? ""}`}>
      <div className="mn-no-results-available-content">
        {icon && icon}
        <div
          className={`mn-no-results-available-title ${
            isLoaReimbursement && "isLoaReimbursement"
          }`}
        >
          {text}
        </div>
        {description && (
          <div className="mn-no-results-available-desc">{description}</div>
        )}
        {addButton && (
          <div className="mn-no-results-action">
            {addButton}
          </div>
        )}
      </div>
    </div>
  );
};

export default MNNoResultsAvailable;

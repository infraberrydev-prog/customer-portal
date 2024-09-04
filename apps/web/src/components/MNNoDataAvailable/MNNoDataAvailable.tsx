import { ReactNode } from "react";
import "./MNNoDataAvailable.scss";
interface iProps {
  icon?: ReactNode;
  text: string;
  description?: string;
}
const MNNoDataAvailable = ({ icon, text, description }: iProps) => {
  return (
    <div className="mn-no-data-available">
      <div className="mn-no-data-available-content">
        {icon && icon}
        <div className="mn-no-data-available-title">{text}</div>
        {description && (
          <div className="mn-no-data-available-desc">{description}</div>
        )}
      </div>
    </div>
  );
};

export default MNNoDataAvailable;

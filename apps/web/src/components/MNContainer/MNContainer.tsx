import { IonSpinner } from "@ionic/react";

import MNBackButton from "components/MNBackButton/MNBackButton";

import "./MNContainer.scss";

type Props = {
  children: React.ReactNode;
  className?: string;
  backBtn?: boolean;
  isLoading?: boolean;
};

const MNContainer = ({ children, className, backBtn, isLoading }: Props) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      );
    }

    return children;
  };

  return (
    <div className={`mn-container ${className || ""}`}>
      {backBtn && <MNBackButton label="Back" />}
      {renderContent()}
    </div>
  );
};

export default MNContainer;

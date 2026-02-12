import MNBackButton from "components/MNBackButton/MNBackButton";

import "./MNContainer.scss";

type Props = {
  children: React.ReactNode;
  className?: string;
  backBtn?: boolean;
};

const MNContainer = ({ children, className, backBtn }: Props) => {
  return (
    <div className={`mn-container ${className || ""}`}>
      {backBtn && <MNBackButton label="Back" />}
      {children}
    </div>
  );
};

export default MNContainer;

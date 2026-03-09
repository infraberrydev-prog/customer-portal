import "./MNPanel.scss";

type Props = {
  children: React.ReactNode;
  className?: string;
};

const MNPanel = ({ children, className }: Props) => {
  return <div className={`mn-panel ${className || ""}`}>{children}</div>;
};

export default MNPanel;

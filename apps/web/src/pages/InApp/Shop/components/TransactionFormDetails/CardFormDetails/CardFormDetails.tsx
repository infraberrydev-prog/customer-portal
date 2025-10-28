import "./CardFormDetails.scss";

interface CardFormDetailsProps {
  children: React.ReactNode;
  className?: string;
}

const CardFormDetails = ({ children, className }: CardFormDetailsProps) => {
  return (
    <div className={`card-form-details-container ${className || ""}`}>
      {children}
    </div>
  );
};

export default CardFormDetails;

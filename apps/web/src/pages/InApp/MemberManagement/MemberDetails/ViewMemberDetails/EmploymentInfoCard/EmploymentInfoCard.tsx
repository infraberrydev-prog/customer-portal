import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./EmploymentInfoCard.scss";

const EmploymentInfoCard = () => {
  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Employment Information</div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair keyText="Employee Number" value="F133008" />
          <MNKeyValuePair keyText="Position" value="Machine Operator" />
          <MNKeyValuePair keyText="Hire Date" value="N/A" />
        </div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair keyText="Work Email Address" value="info@fxmfg.com" />
          <MNKeyValuePair keyText="Work Contact Number" value="+639299940123" />
          <MNKeyValuePair keyText="TIN" value="111-333-444-666" />
          <MNKeyValuePair keyText="Gross Monthly Salary" value="₱28,000.00" />
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoCard;

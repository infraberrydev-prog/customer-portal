import { KeyValuePair } from "../KeyPair/KeyValuePair";

const EmploymentInfoWidget = () => {
  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Employment Information</div>

        <div className="mn-flex wrap gap-8">
          <KeyValuePair keyText="Employee Number" value="F133008" />
          <KeyValuePair keyText="Position" value="Machine Operator" />
          <KeyValuePair keyText="Hire Date" value="N/A" />
        </div>

        <div className="mn-flex wrap gap-8">
          <KeyValuePair keyText="Work Email Address" value="info@fxmfg.com" />
          <KeyValuePair keyText="Work Contact Number" value="+639299940123" />
          <KeyValuePair keyText="TIN" value="111-333-444-666" />
          <KeyValuePair keyText="Gross Monthly Salary" value="₱28,000.00" />
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoWidget;

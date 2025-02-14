import "./MemberEmploymentInfoView.scss";

const MemberEmploymentInfoView = () => {
  return (
    <div className="mm-view-details">
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Employment Information</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Employee Number </p>
          <p className="mm-view-text">F133008</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Position</p>
          <p className="mm-view-text">Machine Operator</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Hire Date</p>
          <p className="mm-view-text">N/A</p>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Work Email Address</p>
          <p className="mm-view-text">info@fxmfg.com</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Work Contact Number </p>
          <p className="mm-view-text">+639299940123</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">TIN</p>
          <p className="mm-view-text">111-333-444-666</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Gross Monthly Salary</p>
          <p className="mm-view-text">₱28,000.00</p>
        </div>
      </div>
    </div>
  );
};

export default MemberEmploymentInfoView;

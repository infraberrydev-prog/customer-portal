import "./MemberEmpAddressView.scss";

const MemberEmpAddressView = () => {
  return (
    <div className="mm-view-details">
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Current Address</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Street Address</p>
          <p className="mm-view-text">39 Northgate, Filinvest City</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Province </p>
          <p className="mm-view-text">Metro Manila</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Municipality / City</p>
          <p className="mm-view-text">Muntinlupa City</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Barangay</p>
          <p className="mm-view-text">Alabang</p>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">ZIP Code</p>
          <p className="mm-view-text">1781</p>
        </div>
      </div>

      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Permanent Address</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Street Address</p>
          <p className="mm-view-text">39 Northgate, Filinvest City</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Province </p>
          <p className="mm-view-text">Metro Manila</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Municipality / City</p>
          <p className="mm-view-text">Muntinlupa City</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Barangay</p>
          <p className="mm-view-text">Alabang</p>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">ZIP Code</p>
          <p className="mm-view-text">1781</p>
        </div>
      </div>

      <p className="mm-view-note">
        To update this member's profile information, kindly send an SDP request
        ticket to mediflex_contactus@medilink.ph
      </p>
    </div>
  );
};

export default MemberEmpAddressView;

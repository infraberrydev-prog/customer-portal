import "./EmploymentInfoWidget.scss";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";
import { formatTINnumber } from "../../../../../utils/lib/common";
import { useWindowSize } from "react-use";

const EmploymentInfoWidget = () => {
  const { authUser } = useAuthStore();
  const { width } = useWindowSize();
  const isDefaultScreenSize = width >= 1652 && width <= 1967;
  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="employment-widget mn-flex column gap-16">
        <div className="profile-details-subtitle">Employment Information</div>
        <div className="employment-widget-grid">
          <MNKeyValuePair
            keyText="Employee Number"
            value={authUser?.employmentInformation?.employeeId}
          />
          <MNKeyValuePair
            keyText="Position"
            value={authUser?.employmentInformation?.position}
          />
          <MNKeyValuePair
            keyText="Hire Date"
            value={authUser?.employmentInformation?.dateHired}
          />
          {/* Do not remove: Empty element to match responsive layout */}
          {isDefaultScreenSize && <MNKeyValuePair keyText="" value={" "} />}

          <MNKeyValuePair
            keyText="Work Email Address"
            value={authUser?.employmentInformation?.workEmailAddress}
          />
          <MNKeyValuePair
            keyText="Work Contact Number"
            value={authUser?.employmentInformation?.workMobileNumber}
          />
          <MNKeyValuePair
            keyText="TIN"
            value={formatTINnumber(
              authUser?.employmentInformation?.tinNumber ?? ""
            )}
          />
          {/* Do not remove: Empty element to match responsive layout */}
          <MNKeyValuePair keyText="" value={" "} />
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoWidget;

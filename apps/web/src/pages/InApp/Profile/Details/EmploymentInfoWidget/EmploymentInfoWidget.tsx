import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";
import { formatCurrency } from "../../../../../utils/lib/common";

const EmploymentInfoWidget = () => {
  const { authUser } = useAuthStore();

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Employment Information</div>

        <div className="mn-flex wrap gap-8">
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
        </div>

        <div className="mn-flex wrap gap-8">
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
            value={authUser?.employmentInformation?.tinNumber}
          />
          <MNKeyValuePair
            keyText="Gross Monthly Salary"
            value={formatCurrency(
              authUser?.employmentInformation?.grossMonthlySalary ?? "0"
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoWidget;

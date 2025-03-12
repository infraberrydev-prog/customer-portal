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
            value={authUser?.employmentInformation?.employeeId || "N/A"}
          />
          <MNKeyValuePair
            keyText="Position"
            value={authUser?.employmentInformation?.position || "N/A"}
          />
          <MNKeyValuePair
            keyText="Hire Date"
            value={authUser?.employmentInformation?.dateHired || "N/A"}
          />
        </div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Work Email Address"
            value={authUser?.employmentInformation?.workEmailAddress || "N/A"}
          />
          <MNKeyValuePair
            keyText="Work Contact Number"
            value={authUser?.employmentInformation?.workMobileNumber || "N/A"}
          />
          <MNKeyValuePair
            keyText="TIN"
            value={authUser?.employmentInformation?.tinNumber || "N/A"}
          />
          <MNKeyValuePair
            keyText="Gross Monthly Salary"
            // TODO: Add handler for currency formatting. Will wait for BE return format.
            value={
              formatCurrency(
                authUser?.employmentInformation?.grossMonthlySalary ?? "0"
              ) || "N/A"
            }
          />
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoWidget;

import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";

const EmploymentInfoWidget = () => {
  const { authUser } = useAuthStore();

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Employment Information</div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Employee Number"
            value={authUser?.employment?.employeeId || "N/A"}
          />
          <MNKeyValuePair
            keyText="Position"
            value={authUser?.employment?.position || "N/A"}
          />
          <MNKeyValuePair
            keyText="Hire Date"
            value={authUser?.employment?.dateHired || "N/A"}
          />
        </div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Work Email Address"
            value={authUser?.employment?.workEmail || "N/A"}
          />
          <MNKeyValuePair
            keyText="Work Contact Number"
            value={authUser?.employment?.workMobile || "N/A"}
          />
          <MNKeyValuePair
            keyText="TIN"
            value={authUser?.employment?.tin || "N/A"}
          />
          <MNKeyValuePair
            keyText="Gross Monthly Salary"
            // TODO: Add handler for currency formatting. Will wait for BE return format.
            value={authUser?.employment?.grossMonthlySalary || "N/A"}
          />
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoWidget;

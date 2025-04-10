import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./EmploymentInfoCard.scss";
import { useMemberManagementStore } from "../../../store";
import { shallow } from "zustand/shallow";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "../../../../../../utils/lib/validations";
import { formatContactNumber } from "../../../../../../utils/global";
import {
  formatCurrency,
  formatTINnumber,
} from "../../../../../../utils/lib/common";

const EmploymentInfoCard = () => {
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );

  if (!memberDetails) return;
  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Employment Information</div>

        <div className="mn-flex between wrap gap-8">
          <MNKeyValuePair
            keyText="Employee Number"
            value={memberDetails.employeeNumber}
          />
          <MNKeyValuePair keyText="Position" value={memberDetails.position} />
          <MNKeyValuePair
            keyText="Hire Date"
            value={dayjs(memberDetails.hireDate).format(DEFAULT_DATE_FORMAT)}
          />
          {/* Do not remove: Empty element to match responsive layout */}
          <MNKeyValuePair keyText="" value={" "} />
        </div>

        <div className="mn-flex between wrap gap-8">
          <MNKeyValuePair
            keyText="Work Email Address"
            value={memberDetails.workEmailAddress}
          />
          <MNKeyValuePair
            keyText="Work Mobile Number"
            value={formatContactNumber(memberDetails.workMobileNumber ?? "")}
          />
          <MNKeyValuePair
            keyText="TIN"
            value={formatTINnumber(memberDetails.tinNumber)}
          />
          <MNKeyValuePair
            keyText="Gross Monthly Salary"
            value={formatCurrency(memberDetails.grossMonthlySalary)}
          />
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoCard;

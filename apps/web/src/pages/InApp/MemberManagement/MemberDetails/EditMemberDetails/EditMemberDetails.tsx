import "./EditMemberDetails.scss";
import { useMemberManagementStore } from "../../store";
import MemberInfoForm from "./MemberInfoForm/MemberInfoForm";
import EmploymentInfoForm from "./EmploymentInfoForm/EmploymentInfoForm";
import AddressDetailsForm from "./AddressDetailsForm/AddressDetailsForm";
import { shallow } from "zustand/shallow";
import { isEmpty } from "lodash";

const EditMemberDetails = () => {
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );
  if (!memberDetails && isEmpty(memberDetails)) return;
  return (
    <div className="member-view-container">
      <MemberInfoForm />
      {memberDetails?.memberType === "employee" && <EmploymentInfoForm />}
      <AddressDetailsForm />
    </div>
  );
};

export default EditMemberDetails;

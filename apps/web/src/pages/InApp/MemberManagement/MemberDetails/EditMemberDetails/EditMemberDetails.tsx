import "./EditMemberDetails.scss";
import { useMemberManagementStore } from "../../store";
import MemberInfoForm from "./MemberInfoForm/MemberInfoForm";
import EmploymentInfoForm from "./EmploymentInfoForm/EmploymentInfoForm";
import AddressDetailsForm from "./AddressDetailsForm/AddressDetailsForm";

const EditMemberDetails = () => {
  const { memberDetails } = useMemberManagementStore();
  return (
    <div className="member-view-container">
      <MemberInfoForm />
      {memberDetails?.memberType === "employee" && <EmploymentInfoForm />}
      <AddressDetailsForm />
    </div>
  );
};

export default EditMemberDetails;

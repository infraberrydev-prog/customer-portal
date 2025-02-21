import "./MemberManagement.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";

import { useEffect } from "react";
import ROUTES_URL from "routes/constants/routes";
import { useHeaderStore } from "stores/global/header";
import MemberTable from "./MemberTable/MemberTable";

import { useMemberManagementStore } from "./store";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { UPLOAD_RESULT } from "./MemberManagementForm/MemberManagementForm";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.memberManagement.index, text: "Member Management" },
];

const MemberManagement = () => {
  const breakpoint = useBreakpoint();
  const { setBreadcrumbsItems } = useHeaderStore();
  const { resetUploadStore, uploadCompleted } = useMemberManagementStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  useEffect(() => {
    
    if (uploadCompleted) {
      showToast("success", {
        message: `Successfully added ${UPLOAD_RESULT.total} members!`,
      });
      resetUploadStore();
    }
  }, [uploadCompleted]);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="member-management-contents">
          <MNBreadcrumbs />
          <MemberTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberManagement;

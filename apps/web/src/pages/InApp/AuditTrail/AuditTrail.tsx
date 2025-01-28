import "./AuditTrail.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";

import { useEffect } from "react";
import ROUTES_URL from "routes/constants/routes";
import { useHeaderStore } from "stores/global/header";

import AuditTrailTable from "./AuditTrailTable/AuditTrailTable";


const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.memberManagement.index, text: "Audit Trail" },
];

const AuditTrail = () => {
  const breakpoint = useBreakpoint();
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="member-management-contents">
          <MNBreadcrumbs />
          <AuditTrailTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default AuditTrail;

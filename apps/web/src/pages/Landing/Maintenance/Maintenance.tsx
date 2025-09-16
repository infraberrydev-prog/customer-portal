import "./Maintenance.scss";
import { useState } from "react";
import { MaintenanceIcon } from "assets/index";
import {
  SUPPORT_CONTACT_EMAIL,
  SUPPORT_CONTACT_NUM,
  useBreakpoint,
} from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";

// TODO: Temporary only as the date and time should be retrieved from BE
const APP_MAINTENANCE_DATE = import.meta.env.VITE_APP_MAINTENANCE_DATE;
const APP_MAINTENANCE_TIME = import.meta.env.VITE_APP_MAINTENANCE_TIME;
const APP_IS_MAINTENANCE = import.meta.env.VITE_APP_IS_MAINTENANCE;

const Maintenance = () => {
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const [scheduled /*setScheduled*/] = useState(true);

  if (APP_IS_MAINTENANCE !== "true") {
    goTo(ROUTES_URL.home.index);
  }

  const scheduledMaintenance = (
    <>
      <div className="maintenance-page-text">
        <p className="upper-text">
          We are conducting a scheduled maintenance on{" "}
          <b>{APP_MAINTENANCE_DATE || "N/A"}</b>, from{" "}
          <b>{APP_MAINTENANCE_TIME || "N/A"} PHT (UTC+8)</b>.
        </p>
        <p className="lower-text">Thanks for your patience.</p>
      </div>
      <div className="maintenance-page-text">
        <p className="upper-text">For LOA and reimbursement concerns,</p>
        <p className="lower-text">
          email <b>{SUPPORT_CONTACT_EMAIL}</b> or call{" "}
          <b>{SUPPORT_CONTACT_NUM}</b>.
        </p>
      </div>
    </>
  );

  const unscheduledMaintenance = (
    <div className="maintenance-page-text">
      We apologize for any inconvenience this may cause. We will be back soon!
    </div>
  );

  return (
    <MNPageNavAnimation>
      <div className={`maintenance-page-content ${breakpoint}`}>
        <div className="maintenance-page-title">
          <MaintenanceIcon className="warning-icon" />
          <p className="maintenance-page-title-text">
            Our site is currently under maintenance.
          </p>
        </div>
        {scheduled ? scheduledMaintenance : unscheduledMaintenance}
        <MNButton
          className="maintenance-page-btn"
          onClick={() => {
            goTo(ROUTES_URL.landing.index);
          }}
        >
          Back to Home
        </MNButton>
      </div>
    </MNPageNavAnimation>
  );
};

export default Maintenance;

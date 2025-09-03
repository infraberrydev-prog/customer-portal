import "./Maintenance.scss";
import { useState } from "react";
import { MaintenanceIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";

const Maintenance = () => {
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const [scheduled, /*setScheduled*/] = useState(true);

  const scheduledMaintenance = (
    <>
      <div className="maintenance-page-text">
        <p className="upper-text">
          We are conducting a scheduled maintenance on <b>11-AUG-2025</b>, 
          from <b>12:00 am - 2:00am PHT (UTC+8)</b>.
        </p>
        <p className="lower-text">
          Thanks for your patience.
        </p>
      </div>
      <div className="maintenance-page-text">
        <p className="upper-text">
          For LOA and reimbursement concerns,
        </p>
        <p className="lower-text">
          email <b>support@medilink.ph</b> or call <b>(02) 8779-6565</b>.
        </p>          
      </div>
    </>
  )

  const unscheduledMaintenance = (
    <div className="maintenance-page-text">
      We apologize for any inconvenience this may cause. We will be back soon!
    </div>
  )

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
  )
}

export default Maintenance;
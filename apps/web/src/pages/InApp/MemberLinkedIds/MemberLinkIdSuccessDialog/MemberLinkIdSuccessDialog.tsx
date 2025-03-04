import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { SuccessStarsIcon } from "assets/index";
import "./MemberLinkIdSuccessDialog.scss";
import { useEffect, useState } from "react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const MemberLinkIdSuccessDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const [timer, setTimer] = useState(5);
  useEffect(() => {
    if (timer) {
      setTimeout(() => setTimer(timer - 1), 1000);
    } else {
      hideDialog();
      goTo(ROUTES_URL.memberLinkedIds.index);
    }
  }, [timer]);

  return (
    <div className={`health-config-confirmation-dialog ${breakpoint}`}>
      <div className="health-config-icon">
        <SuccessStarsIcon />
      </div>
      <div className="health-config-title">Member ID linked!</div>
      <div className="health-config-desc">
        You've successfully added your ID.
      </div>
      <div className="health-config-desc">ID Number: 1111-1111-0000-0900</div>

      <div className="consent-action-btns">
        <MNButton
          className="mn-health-config-btn"
          onClick={() => {
            hideDialog();
            goTo(ROUTES_URL.memberLinkedIds.index);
          }}
        >
          Close ({`${timer}s`})
        </MNButton>
      </div>
    </div>
  );
};

export default MemberLinkIdSuccessDialog;

import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { SuccessStarsIcon } from "assets/index";
import "./MemberVerifyIdSuccessDialog.scss";
import { useEffect, useState } from "react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

interface MemberVerifyIdSuccessDialogProps {
  idTitle: string;
  idNumber: string;
}

const MemberVerifyIdSuccessDialog = ({
  idTitle,
  idNumber,
}: MemberVerifyIdSuccessDialogProps) => {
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
      <div className="health-config-title">{idTitle} verified!</div>
      <div className="health-config-desc">
        You've successfully verified your {idTitle}.
      </div>
      <div className="health-config-desc">ID Number: {idNumber}</div>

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

export default MemberVerifyIdSuccessDialog;

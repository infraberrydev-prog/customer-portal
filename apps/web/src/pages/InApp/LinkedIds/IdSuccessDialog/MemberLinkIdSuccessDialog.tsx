import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { SuccessStarsIcon } from "assets/index";
import "./MemberLinkIdSuccessDialog.scss";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";

const MemberLinkIdSuccessDialog = ({ idType, idNumber }: { idType?: string, idNumber?: string }) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();


  return (
    <div className={`health-config-confirmation-dialog ${breakpoint}`}>
      <div className="health-config-icon">
        <SuccessStarsIcon />
      </div>
      <div className="health-config-title"> {idType} linked!</div>
      <div className="health-config-desc">
        You've successfully added your {idType}.
      </div>
      <div className="health-config-desc">{`ID Number: ${
        idNumber ?? "-"
      }`}</div>

      <div className="consent-action-btns">
        <MNButton
          className="mn-health-config-btn"
          onClick={() => {
            hideDialog();
            goTo(-1);
          }}
        >
          Close
        </MNButton>
      </div>
    </div>
  );
};

export default MemberLinkIdSuccessDialog;

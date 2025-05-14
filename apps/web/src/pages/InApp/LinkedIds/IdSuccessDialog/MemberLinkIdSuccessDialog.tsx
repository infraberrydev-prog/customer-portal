import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { SuccessStarsIcon } from "assets/index";
import "./MemberLinkIdSuccessDialog.scss";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { RENDER_PAGE_IDS } from "../IdWidget/config";
import { useIdWidgetStore } from "../IdWidget/useIdWidgetStore";

const MemberLinkIdSuccessDialog = ({ idType, idNumber }: { idType?: string, idNumber?: string }) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { setRenderPage } = useIdWidgetStore();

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
            setRenderPage(RENDER_PAGE_IDS.other);
            goTo(ROUTES_URL.memberLinkedIds.index);
          }}
        >
          Close
        </MNButton>
      </div>
    </div>
  );
};

export default MemberLinkIdSuccessDialog;

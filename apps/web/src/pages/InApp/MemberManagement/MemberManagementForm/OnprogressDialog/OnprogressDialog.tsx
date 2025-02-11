import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import "./OnprogressDialog.scss";

interface OnprogressProps {
  onConfirm: () => void;
}

const OnprogressDialog: React.FC<OnprogressProps> = ({ onConfirm }) => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`onprogress-confirmation-dialog ${breakpoint}`}>
      <div className="onprogress-title">Navigating to a different screen</div>
      <div className="onprogress-desc">
        <div>
          A file upload is in progress. Complete it before navigating to a
          different screen.
        </div>
      </div>

      <div className="consent-action-btns">
        <MNButton className="mn-onprogress-btn" onClick={onConfirm}>
          Okay
        </MNButton>
      </div>
    </div>
  );
};

export default OnprogressDialog;

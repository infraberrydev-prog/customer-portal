import ROUTES_URL from "../../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { MNButton } from "../../../MNButton/MNButton";
import { useMNDialogStore } from "../../../MNDialog/store";
import "./LogOutDialog.scss";

const LogOutDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  return (
    <div className="logout-dialog">
      <div className="logout-title">Are You Sure You Want to Log Out?</div>
      <div>
        Are you sure you want to log out? Your current session will be ended.
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="medium" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton
          className="mn-logout-btn"
          onClick={() => {
            // todo: clear/remove users from store, invalidate the token, call the api logout
            goTo(ROUTES_URL.logIn, -1);
            hideDialog();
          }}
        >
          Log Out
        </MNButton>
      </div>
    </div>
  );
};

export default LogOutDialog;

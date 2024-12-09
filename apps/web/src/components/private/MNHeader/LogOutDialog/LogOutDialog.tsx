import { shallow } from "zustand/shallow";
import ROUTES_URL from "../../../../routes/constants/routes";
import { useAuthStore } from "../../../../stores/global/auth";
import { useBreakpoint, getApiErrorMsg } from "../../../../utils/global";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { MNButton } from "../../../MNButton/MNButton";
import { useMNDialogStore } from "../../../MNDialog/store";
import { AxiosError } from "axios";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import "./LogOutDialog.scss";
import { logoutUser } from "services/auth";

const LogOutDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const [cleanUpAuth] = useAuthStore(
    (store) => [store.cleanUpAuth, store.authUser],
    shallow
  );

  const proceedToLogout = async () => {
    try {
      // call api to revoke token from backend
      await logoutUser();
      // todo: clear/remove users from store, invalidate the token, call the api logout
      cleanUpAuth();
      useAuthStore.persist.clearStorage();
      localStorage.removeItem("authUser");
      localStorage.clear();
      hideDialog();
      goTo(ROUTES_URL.logIn, -1);
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
    }
  };

  return (
    <div className={`logout-dialog ${breakpoint}`}>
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
          isFormComponent
          onClick={proceedToLogout}
        >
          Log Out
        </MNButton>
      </div>
    </div>
  );
};

export default LogOutDialog;

import "./LogOutDialog.scss";
import { IonLabel } from "@ionic/react";
import { InfoBlueCircleIcon } from "assets";
import { shallow } from "zustand/shallow";
import { logoutUser } from "services/auth";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { queryClient } from "routes/RouterQuery";
import { useAppSettingsStore } from "stores/global/appSettings";
import { useAuthStore } from "stores/global/auth";
import {
  useBreakpoint,
  getApiErrorMsg,
  stopTokenExpiryCheck,
} from "utils/global";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { useMemberCoverageStore } from "stores/global/memberCoverages";
import { useMNDialogStore } from "../../../MNDialog/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { MNButton } from "../../../MNButton/MNButton";
import { AxiosError } from "axios";
import ROUTES_URL from "routes/constants/routes";

const LogOutDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const [cleanUpAuth] = useAuthStore(
    (store) => [store.cleanUpAuth, store.authUser],
    shallow
  );
  const [cleanUpIdCard] = useMemberCardStore(
    (store) => [store.cleanUpIdCards],
    shallow
  );
  const { setAppSettings } = useAppSettingsStore();
  const { setHasLOACoverages } = useMemberCoverageStore();

  const completeLogout = () => {
    cleanUpAuth();
    cleanUpIdCard();
    stopTokenExpiryCheck();
    setAppSettings(null);
    setHasLOACoverages(true);
    useAuthStore.persist.clearStorage();
    localStorage.removeItem("authUser");
    localStorage.clear();
    hideDialog();
    queryClient.clear();
    goTo(ROUTES_URL.logIn, -1);
  };

  const proceedToLogout = async () => {
    try {
      // call api to revoke token from backend
      await logoutUser();
      // todo: clear/remove users from store, invalidate the token, call the api logout
      completeLogout();
    } catch (error) {
      // console.log("error -- ", error);
      const axiosError = error as unknown as AxiosError;
      const errorResp = getApiErrorMsg(axiosError);
      if (
        axiosError &&
        axiosError.response &&
        axiosError.response?.status === 401
      ) {
        completeLogout(); // todo: when user token session expires logout it -> recheck this implement with BE
      } else {
        showToast("error", {
          message: errorResp,
        });
      }
    }
  };

  return (
    <div className={`logout-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-8 item-center">
        <InfoBlueCircleIcon className="warning-icon" />
        <IonLabel className="mn-content-title warning">Confirm Logout</IonLabel>
      </div>
      <div>
        Are you sure you want to log out? You will be redirected to the login
        screen.
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          No
        </MNButton>
        <MNButton
          className="mn-logout-btn"
          isFormComponent
          onClick={proceedToLogout}
        >
          Yes
        </MNButton>
      </div>
    </div>
  );
};

export default LogOutDialog;

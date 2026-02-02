import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { queryClient } from "routes/RouterQuery";
import { useAppSettingsStore } from "stores/global/appSettings";
import { useAuthStore } from "stores/global/auth";
import { useMemberCoverageStore } from "stores/global/memberCoverages";
import { stopTokenExpiryCheck } from "utils/global";
import { shallow } from "zustand/shallow";

export const useCleanUpUser = () => {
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

  return () => {
    console.log("CLEAN UUUUPPPP");
    cleanUpAuth();
    cleanUpIdCard();
    stopTokenExpiryCheck();
    setAppSettings(null);
    setHasLOACoverages(true);
    useAuthStore.persist.clearStorage();
    localStorage.removeItem("authUser");
    localStorage.clear();
    queryClient.clear();
  };
};

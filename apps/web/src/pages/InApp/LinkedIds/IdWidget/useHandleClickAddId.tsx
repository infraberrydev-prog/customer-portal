import { AxiosError } from "axios";
import { checkConsent } from "services/auth";
import { ConsentModuleType } from "types/Global/global";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import ShareInfoConsentDialog from "../ShareInfoConsentDialog/ShareInfoConsentDialog";

export const useHandleClickAddId = (handleRedirect: () => void) => {
  const { authUser } = useAuthStore();
  const { showDialog } = useMNDialogStore();

  const handleClickAddId = async ({ module }: { module: ConsentModuleType }) => {
    try {
      const consent = await checkConsent({
        memberId: String(authUser?.profile?.id),
        module,
      });

      if (consent?.status) {
        handleRedirect();
      } /* else {   // TODO: no error handling on BE side for now
          showDialog({
            dialogComponent: (
              <ShareInfoConsentDialog onClickAgreeRoute={handleRedirect} module={module} memberId={String(authUser?.profile?.id)}/>
            ),
            hideCloseBtn: true,
          });
        } */
    } catch (error) {
      // console.log("error -- ", error);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      // TODO: no error handling on BE side for now
      if (respError.statusCode === 404) {
        showDialog({
          dialogComponent: (
            <ShareInfoConsentDialog
              onClickAgreeRoute={handleRedirect}
              module={module}
              memberId={String(authUser?.profile?.id)}
            />
          ),
          hideCloseBtn: true,
        });
      }
      if (respError.statusCode === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      }
    }
  };

  return { handleClickAddId };
};

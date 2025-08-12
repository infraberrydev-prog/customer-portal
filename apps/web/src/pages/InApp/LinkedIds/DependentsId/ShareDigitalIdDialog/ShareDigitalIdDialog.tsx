import "./ShareDigitalIdDialog.scss";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { LinkAngled } from "assets/index";
import ROUTES_URL from "routes/constants/routes";
import { useMutation } from "@tanstack/react-query";
import { dependentIdGenerateToken } from "services/dependentId";
import { copyToClipboard } from "utils/lib/common";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import { AxiosError } from "axios";
import { iDependentIdGenerateToken } from "types/User/users";
import { useEffect, useState } from "react";
import { IonSpinner } from "@ionic/react";

const ShareDigitalIdDialog = ({ pCardNo }: { pCardNo: string }) => {
  const { hideDialog, showDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const [dependentUrl, setDependentUrl] = useState<string>("");

  const copyGeneratedURL = useMutation({
    mutationFn: (cardNo: string) =>
      dependentIdGenerateToken({ cardNo: cardNo }),
    onSuccess: (
      generatedTokenData: iDependentIdGenerateToken,
      cardNo: string
    ) => {
      const baseUrl = window.location.origin;
      const url = `${baseUrl}/${ROUTES_URL.idFullDetails
        .replace(/^\//, "")
        .replace(":dependentToken", generatedTokenData.dependent_token)
        .replace(":cardNo", cardNo)}`;

      setDependentUrl(url);
    },
    onError: (error) => {
      hideDialog();
      showToast("error", {
        message: "Unable to share digital ID, please try again",
        hideIcon: true,
      });

      // API error
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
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
    },
  });

  const handleCopy = () => {
    copyToClipboard(dependentUrl);
    showToast("success", {
      message: "Dependent ID link copied!",
      hideIcon: true,
    });
  };

  useEffect(() => {
    copyGeneratedURL.mutate(pCardNo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`share-digital-id-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-24 ion-margin">
        <div className="mn-text no-weight-16 bold">Share Digital ID</div>
        <div className="mn-flex column main-content">
          <div className="mn-text medium">Dependent ID Link</div>
          <div className="copy-url-content">
            <LinkAngled className="link-icon" />
            <div className="url">
              {copyGeneratedURL.isPending ? (
                <IonSpinner color="primary" />
              ) : (
                <input
                  type="text"
                  readOnly
                  value={dependentUrl}
                  onCopy={handleCopy}
                />
              )}
            </div>
            <MNButton
              className="mn-discard-id-btn"
              disabled={!dependentUrl}
              onClick={handleCopy}
            >
              Copy
            </MNButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareDigitalIdDialog;

// import { useEffect } from "react";
import { IonIcon, IonLabel } from "@ionic/react";
import { shallow } from "zustand/shallow";
import "./ConfirmIdentity.scss";
import { MNButton } from "components/MNButton/MNButton";
import { RENDER_PAGE } from "../config";
import { informationCircleOutline } from "ionicons/icons";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useBreakpoint } from "../../../../utils/global";
import { useMNLoaderStore } from "components/MNLoader/store";
import { useVerifyProfileStore } from "../store";
import { MNKeyValuePair } from "../../../../components/MNKeyValuePair/MNKeyValuePair";
import { confirmMemberIdentity } from "../../../../services/members";
import { includes, isEmpty } from "lodash";
import { MEMBER_STATUS_MAP } from "../../../../types/Global/constants";
import {
  formatToTitleCase,
  formatToTitleCaseExtensionName,
} from "utils/lib/common";

const ConfirmIdentity = () => {
  const breakpoint = useBreakpoint();
  const { setIsMNLoading } = useMNLoaderStore();
  const { setRenderPage, initialProfileDetails, clearInitialDetails } =
    useVerifyProfileStore((store) => {
      return {
        setRenderPage: store.setRenderPage,
        initialProfileDetails: store.initialProfileDetails,
        clearInitialDetails: store.clearInitialDetails,
      };
    }, shallow);
  const { goTo } = useNavigateAnimation();

  const handleConfirmIdentity = async () => {
    setIsMNLoading(true);

    if (initialProfileDetails) {
      try {
        const response = await confirmMemberIdentity({
          memberExternalID: initialProfileDetails.memberProfile.profile.id,
          isConfirmed: true,
        });
        if (response && response.status.success) {
          setIsMNLoading(false);
          goTo(ROUTES_URL.account.setup);
        }
      } catch (error) {
        // console.log("confirm Identify - Error: ", error);
      }
    }
  };

  const isContinueSetup =
    initialProfileDetails &&
    initialProfileDetails.isConfirmed &&
    initialProfileDetails.isVerified &&
    isEmpty(initialProfileDetails.memberProfile.biometrics?.faceBiometricsUrl);

  const isCompletedSetup =
    initialProfileDetails &&
    ((includes(
      [MEMBER_STATUS_MAP.A.code, MEMBER_STATUS_MAP.E.code],
      initialProfileDetails.memberProfile.profile.status
    ) &&
      !isEmpty(
        initialProfileDetails.memberProfile.biometrics?.faceBiometricsUrl
      )) ||
      initialProfileDetails.isCompleted);

  // console.log(
  //   "isContinueSetup ------ ",
  //   isContinueSetup,
  //   initialProfileDetails
  // );

  return (
    <div className={`confirm-container ${breakpoint}`}>
      <div className="mn-flex column item-center">
        <IonLabel className="mn-text title center">
          Confirm Your Identity
        </IonLabel>
        <IonLabel className="mn-text description">Is this you?</IonLabel>
        {isCompletedSetup && (
          <div className="confirm-alert">
            <div className="confirm-alert-icon">
              <IonIcon icon={informationCircleOutline} size="large" />
            </div>
            <IonLabel className="confirm-alert-text">
              It looks like you have already completed your profile setup. If
              you have any concerns, please contact the HR department.
            </IonLabel>
          </div>
        )}

        {isContinueSetup && (
          <div className="confirm-alert gray-notice">
            {/* <IonLabel className="confirm-alert-text">
              You've already set up your member profile and verified your
              account. This additional step simply involves capturing your
              <b>{` Facial Biometrics `}</b> via <b>{` kiosk `}</b> as
              additional data in your member profile.
            </IonLabel> */}
            <IonLabel className="confirm-alert-text">
              You've already set up your member profile and verified your
              account.
            </IonLabel>
          </div>
        )}
      </div>
      <div className="confirm-details-container">
        <div>
          <IonLabel className="confirm-description">
            Member Information
          </IonLabel>
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item wrap"
            keyText="First Name"
            value={formatToTitleCase(
              initialProfileDetails?.memberProfile.profile.personal.firstName
            )}
          />
          <MNKeyValuePair
            className="row-item wrap"
            keyText="Last Name"
            value={formatToTitleCase(
              initialProfileDetails?.memberProfile.profile.personal.lastName
            )}
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item wrap"
            keyText="Middle Name"
            value={formatToTitleCase(
              initialProfileDetails?.memberProfile.profile.personal.middleName
            )}
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Extension / Suffix"
            value={formatToTitleCaseExtensionName(
              initialProfileDetails?.memberProfile.profile.personal.suffix
            )}
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="Organization Name"
            value={initialProfileDetails?.memberProfile.account.name}
          />
          {initialProfileDetails?.memberProfile?.account?.type?.code === "C" ? (
            <MNKeyValuePair
              className="row-item"
              keyText="Employee Number"
              value={
                initialProfileDetails?.memberProfile.employmentInformation
                  ?.employeeId
              }
            />
          ) : (
            <></>
          )}
        </div>
      </div>
      {isCompletedSetup || isContinueSetup ? (
        <MNButton
          onClick={() => {
            clearInitialDetails();
            setRenderPage(RENDER_PAGE.verify);
          }}
        >
          Go Back
        </MNButton>
      ) : (
        <div className="confirm-action-btns">
          <MNButton
            fill="outline"
            color="primary"
            onClick={() => {
              setRenderPage(RENDER_PAGE.verify);
            }}
          >
            Not me
          </MNButton>
          <MNButton onClick={handleConfirmIdentity}>Yes, this is me</MNButton>
        </div>
      )}
    </div>
  );
};

export default ConfirmIdentity;

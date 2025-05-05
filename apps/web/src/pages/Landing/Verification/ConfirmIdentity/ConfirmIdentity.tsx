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
    console.log(
      "initial profile details confirm identity: ",
      initialProfileDetails
    );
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
        console.log("confirm Identify - Error: ", error);
      }
    }
  };

  return (
    <div className={`confirm-container ${breakpoint}`}>
      <div className="mn-flex column item-center">
        <IonLabel className="mn-text title center">
          Confirm Your Identity
        </IonLabel>
        <IonLabel className="mn-text description">Is this you?</IonLabel>
        {initialProfileDetails && initialProfileDetails.isCompleted && (
          <div className="confirm-alert">
            <div className="confirm-alert-icon">
              <IonIcon icon={informationCircleOutline} size="large" />
            </div>
            <IonLabel className="confirm-alert-text">
              It looks like you have already completed your employee profile
              setup. If you have any concerns, please contact the HR department.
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
            className="row-item"
            keyText="First Name"
            value={
              initialProfileDetails?.memberProfile.profile.personal.firstName ||
              "N/A"
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Last Name"
            value={
              initialProfileDetails?.memberProfile.profile.personal.lastName ||
              "N/A"
            }
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="Middle Name"
            value={
              initialProfileDetails?.memberProfile.profile.personal
                .middleName || "N/A"
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Extension / Suffix"
            value={
              initialProfileDetails?.memberProfile.profile.personal.suffix ||
              "N/A"
            }
          />
        </div>
        <div className="mn-flex gap-8 confirm-details-row">
          <MNKeyValuePair
            className="row-item"
            keyText="Organization Name"
            value={
              initialProfileDetails?.memberProfile.employmentInformation.account
                .name || "N/A"
            }
          />
          <MNKeyValuePair
            className="row-item"
            keyText="Employee Number"
            value={
              initialProfileDetails?.memberProfile
                ? initialProfileDetails?.memberProfile.employmentInformation
                    .employeeId
                : "N/A"
            }
          />
        </div>
      </div>
      {initialProfileDetails && initialProfileDetails.isCompleted ? (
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

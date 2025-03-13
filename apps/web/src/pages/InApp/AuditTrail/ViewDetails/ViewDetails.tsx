import { useParams } from "react-router-dom";
import { IonLabel } from "@ionic/react";
import MNBackButton from "../../../../components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "../../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../../utils/global";
import "./ViewDetails.scss";
import { MNButton } from "../../../../components/MNButton/MNButton";
import { DownloadIcon } from "../../../../assets";
import DetailsTable from "./DetailsTable/DetailsTable";
import { downloadAuditTrailDetails } from "services/audit";

const ViewDetails = () => {
  const breakpoint = useBreakpoint();
  const { id } = useParams();

  // todo: API integration and data design - define the interface here once API is ready
  // todo: once API is ready, create a logic to map the API response with keyLabel and keyValue to retain looping
  const DUMMY_DETAILS = [
    { keyLabel: "Actor", keyValue: "Matt Murillo" },
    { keyLabel: "Email Address", keyValue: "mmmurillo@fxmfg.com" },
    { keyLabel: "IP address", keyValue: "13.229.18.444" },
    { keyLabel: "Date and Time", keyValue: "18-JUN-2024 18:45:11 UTC" },
  ];

  const DUMMY_ACTION_DETAILS = [
    { keyLabel: "Module", keyValue: "Member Management" },
    { keyLabel: "Action", keyValue: "Edit" },
    {
      keyLabel: "Member Name",
      keyValue: "Juan Dela Cruz",
      className: "details-name",
    },
    { keyLabel: "Email Address", keyValue: "juandelacruz@email.com" },
  ];

  const exportAuditTrailDetails = async () => {
    const resp = await downloadAuditTrailDetails({
      auditLogId: Number(id) || 1,
    });
    console.info(resp?.downloadUrls);
    if (resp?.downloadUrls) {
      window.open(resp?.downloadUrls, "_blank");
    }
  };

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        {breakpoint !== "laptop" ? (
          <>Mobile View is not supported</>
        ) : (
          <div className={`audit-details-page ${breakpoint}`}>
            <MNBackButton label="Back to Audit Trail" />
            <div className="audit-details-card mn-card">
              <div className="audit-card-header-cntnr">
                <IonLabel className="audit-details-header">
                  View Details
                </IonLabel>
                <MNButton
                  className="audit-details-download"
                  onClick={exportAuditTrailDetails}
                >
                  <div className="mn-flex item-center gap-8">
                    <DownloadIcon className="audit-dl-icon" />
                    <IonLabel>Download Data</IonLabel>
                  </div>
                </MNButton>
              </div>

              <div className="mn-flex between">
                {DUMMY_DETAILS.map((detail, index) => {
                  return (
                    <div className={`mn-flex column gap-8`} key={index}>
                      <IonLabel className="mn-key-text mn-ellipsis">
                        {detail.keyLabel}
                      </IonLabel>
                      <IonLabel className="mn-key-value mn-ellipsis">
                        {detail.keyValue}
                      </IonLabel>
                    </div>
                  );
                })}
              </div>
              <div className="mn-divider" />
              <div className="mn-flex between">
                {DUMMY_ACTION_DETAILS.map((detail, index) => {
                  return (
                    <div
                      className={`mn-flex column gap-8 details-key-value ${detail.className}`}
                      key={index}
                    >
                      <IonLabel className="mn-key-text mn-ellipsis">
                        {detail.keyLabel}
                      </IonLabel>
                      <IonLabel className="audit-value mn-key-value mn-ellipsis">
                        {detail.keyValue}
                      </IonLabel>
                    </div>
                  );
                })}
              </div>

              <DetailsTable />
            </div>
          </div>
        )}
      </div>
    </MNPageNavAnimation>
  );
};

export default ViewDetails;

import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import { useQuery } from "@tanstack/react-query";
import { IonLabel } from "@ionic/react";
import MNBackButton from "../../../../components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "../../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../../utils/global";
import "./ViewDetails.scss";
import { MNButton } from "../../../../components/MNButton/MNButton";
import { DownloadIcon } from "../../../../assets";
import DetailsTable from "./DetailsTable/DetailsTable";
import { downloadAuditTrailDetails } from "services/audit";
import { getAuditsDetailActions } from "services/audit";
import { useEffect } from "react";
import { useAuditTrailStore } from "../store";
import { getApiErrorMsg } from "../../../../utils/global";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";

const ViewDetails = () => {
  const breakpoint = useBreakpoint();
  const { id } = useParams();
  const { setAuditTrailDetailsTable } = useAuditTrailStore();

  // todo: API integration and data design - define the interface here once API is ready
  const { data: auditDetails } = useQuery({
    queryKey: ["GET_AUDITS_ACTIONS"],
    queryFn: async () => {
      try {
        const fetchData = await getAuditsDetailActions({
          auditLogId: Number(id),
        });

        if (fetchData) {
          return fetchData;
        } else {
          return null;
        }
      } catch (error) {
        const errorResp = getApiErrorMsg(error as unknown as AxiosError);
        showToast("error", {
          message: errorResp,
        });

        
      }
    },
    retry: 1,
  });

  useEffect(() => {
    const col: string[] = auditDetails?.column_name || [];
    const transformData = col.map((column, index) => ({
      id: index + 1,
      formField: column.charAt(0).toUpperCase() + column.slice(1),
      oldValue: auditDetails?.old_value[column] || "",
      newValue: auditDetails?.new_value[column] || "",
    }));

    setAuditTrailDetailsTable(transformData || []);
  }, [auditDetails]);

  const exportAuditTrailDetails = async () => {
    const resp = await downloadAuditTrailDetails({
      auditLogId: Number(id) || 1,
    });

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
                <div className={`mn-flex column gap-8`}>
                  <IonLabel className="mn-key-text mn-ellipsis">Actor</IonLabel>
                  <IonLabel className="mn-key-value mn-ellipsis">
                    {auditDetails?.entity_name}
                  </IonLabel>
                </div>
                <div className={`mn-flex column gap-8`}>
                  <IonLabel className="mn-key-text mn-ellipsis">
                    Email Address
                  </IonLabel>
                  <IonLabel className="mn-key-value mn-ellipsis">
                    {auditDetails?.email || "--"}
                  </IonLabel>
                </div>
                <div className={`mn-flex column gap-8`}>
                  <IonLabel className="mn-key-text mn-ellipsis">
                    IP address
                  </IonLabel>
                  <IonLabel className="mn-key-value mn-ellipsis">
                    {auditDetails?.ip_address}
                  </IonLabel>
                </div>
                <div className={`mn-flex column gap-8`}>
                  <IonLabel className="mn-key-text mn-ellipsis">
                    Date and Time
                  </IonLabel>
                  <IonLabel className="mn-key-value mn-ellipsis">
                    {dayjs(auditDetails?.timestamp).format(
                      "YYYY-MM-DD HH:mm:ss UTC"
                    )}
                  </IonLabel>
                </div>
              </div>
              <div className="mn-divider" />
              <div className="mn-flex between">
                <div className="mn-flex column gap-8 details-key-value">
                  <IonLabel className="mn-key-text mn-ellipsis">
                    Module
                  </IonLabel>
                  <IonLabel className="audit-value mn-key-value mn-ellipsis">
                    {auditDetails?.module}
                  </IonLabel>
                </div>
                <div className="mn-flex column gap-8 details-key-value">
                  <IonLabel className="mn-key-text mn-ellipsis">
                    Action
                  </IonLabel>
                  <IonLabel className="audit-value mn-key-value mn-ellipsis">
                    {auditDetails?.action}
                  </IonLabel>
                </div>
                <div className="mn-flex column gap-8 details-key-value">
                  <IonLabel className="mn-key-text mn-ellipsis">
                    Member Name
                  </IonLabel>
                  <IonLabel className="audit-value mn-key-value mn-ellipsis">
                    {auditDetails?.name}
                  </IonLabel>
                </div>
                <div className="mn-flex column gap-8 details-key-value">
                  <IonLabel className="mn-key-text mn-ellipsis">
                    Email Address
                  </IonLabel>
                  <IonLabel className="audit-value mn-key-value mn-ellipsis">
                    {auditDetails?.entity_email}
                  </IonLabel>
                </div>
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

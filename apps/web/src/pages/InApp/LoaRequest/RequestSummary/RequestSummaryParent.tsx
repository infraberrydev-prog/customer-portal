import { IonLabel } from "@ionic/react";
import "./RequestSummaryParent.scss";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import MemberInformation from "./MemberInformation/MemberInformation";
import LoaRequestInformation from "./LoaRequestInformation/LoaRequestInformation";
import RequestSummaryButtons from "./RequestSummaryButtons/RequestSummaryButtons";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import UploadedDocuments from "./UploadedDocuments/UploadedDocuments";

const RequestSummaryParent = () => {
  const { loaRequestType } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();

  return (
    <div
      className={`request-summary-container mn-flex column gap-32  ${breakpoint}`}
    >
      <div className="request-summary-form-title-desc dark">
        <IonLabel className="request-summary-form-title mn-font-lg bold">
          {" "}
          Request Summary{" "}
        </IonLabel>
        <IonLabel className="mn-text desc">
          {" "}
          Review your LOA request details and submit the request.{" "}
        </IonLabel>
      </div>
      <div className="mn-flex gap-8 confirm-identity-row">
        <MNKeyValuePair
          className="row-item"
          keyText={"LOA Request Type"}
          value={loaRequestType?.title === null ? "" : loaRequestType?.title}
        />
      </div>
      <MemberInformation />
      <LoaRequestInformation />
      {loaRequestType?.value === 'op_lab' && <UploadedDocuments />}
      <RequestSummaryButtons />
    </div>
  );
};

export default RequestSummaryParent;

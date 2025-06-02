import { IonLabel } from "@ionic/react";
import "./RequestSummaryParent.scss";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import MemberInformation from "./MemberInformation/MemberInformation";
import LoaRequestInformation from "./LoaRequestInformation/LoaRequestInformation";
import RequestSummaryButtons from "./RequestSummaryButtons/RequestSummaryButtons";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import UploadedDocuments from "./UploadedDocuments/UploadedDocuments";
import LOA_REQUEST_TYPES from "../config";

interface RequestSummaryProps {
  updateSwiperHeight?: () => void;
}

const RequestSummaryParent = ({ updateSwiperHeight }: RequestSummaryProps) => {
  const { loaRequestType } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`request-summary-container mn-flex column  ${breakpoint}`}>
      <div className="request-summary-form-title-desc mn-flex gap-32 dark">
        <div className="mn-flex column gap-8">
          <IonLabel className="request-summary-form-title mn-font-lg bold">
            {" "}
            Request Summary{" "}
          </IonLabel>
          <IonLabel className="mn-text description">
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
      </div>
      <MemberInformation updateSwiperHeight={updateSwiperHeight} />
      <LoaRequestInformation updateSwiperHeight={updateSwiperHeight} />
      {loaRequestType?.value === LOA_REQUEST_TYPES.opLab.code && (
        <UploadedDocuments updateSwiperHeight={updateSwiperHeight} />
      )}
      <RequestSummaryButtons />
    </div>
  );
};

export default RequestSummaryParent;

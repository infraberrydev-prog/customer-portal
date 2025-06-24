import { IonLabel } from "@ionic/react";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useEffect } from "react";
import { useAuthStore } from "stores/global/auth";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import LoaRequestInformation from "./LoaRequestInformation/LoaRequestInformation";
import MemberInfo from "./LoaMemberInfo/MemberInfo";
import RequestSummaryButtons from "./RequestSummaryButtons/RequestSummaryButtons";
import "./RequestSummaryParent.scss";
import "./LoaRequestSummary.scss";

interface RequestSummaryProps {
  updateSwiperHeight?: () => void;
}

interface LoaDocument {
  file: File;
  id?: string;
  name?: string;
}

const LoaRequestSummary = ({ updateSwiperHeight }: RequestSummaryProps) => {
  const { 
    confirmDetailsInfo,
    loaRequestInfo,
    loaRequestType,
    setSubmitLoaAPIInfo,
    selectedExternalId,
  } = useLoaRequestInfoStore();
  const { isDependentAccount, authUser } = useAuthStore();
  const breakpoint = useBreakpoint();

  const isLoaDocument = (doc: unknown): doc is LoaDocument => {
    return Boolean(
      doc &&
        typeof doc === "object" &&
        "file" in doc &&
        doc.file instanceof File
    );
  };

  useEffect(() => {
    if (confirmDetailsInfo && loaRequestInfo) {
      setSubmitLoaAPIInfo({
        dto: {
          requestType: loaRequestType?.value+'s' || '',
          policyNumber: confirmDetailsInfo?.cardInformation.policyNumber || '',
          externalMediflexId: isDependentAccount
            ? authUser?.profile?.id || ''
            : selectedExternalId || '',
          requestorExternalId: authUser?.profile.id || '',
          procedureCode: loaRequestInfo?.cptCode || '',
          procedureDescription: loaRequestInfo?.procedure || '',
          diagnosesCode: "123123",
          diagnosesDescription: "test",
          chiefComplaint: loaRequestInfo?.chiefComplaint || '',
          facilityCode: 9898,
          physicianCode: "1111",
          physicianName: loaRequestInfo?.physician || '',
          physicianSpecialization: loaRequestInfo?.specialization || '',
          amount: 0,
          coverageCode: "123123",
          planCode: confirmDetailsInfo?.cardInformation.planType || '',
        },
        //         dto: {
        //   requestType: loaRequestType?.title || '',
        //   policyNumber: confirmDetailsInfo?.cardInformation.policyNumber || '',
        //   externalMediflexId: isDependentAccount
        //   ? authUser?.profile?.id || ''
        //   : selectedExternalId || '',
        //   requestorExternalId: authUser?.profile.id || '',
        //   procedureCode: loaRequestInfo?.cptCode || '',
        //   procedureDescription: loaRequestInfo?.procedure || '',
        //   diagnosesCode: "123123",
        //   diagnosesDescription: "test",
        //   chiefComplaint: loaRequestInfo?.chiefComplaint || '',
        //   facilityCode: loaRequestInfo?.hospitalName || '',
        //   physicianCode: "1111",
        //   physicianName: loaRequestInfo?.physician || '',
        //   physicianSpecialization: loaRequestInfo?.specialization || '',
        //   amount: 0,
        //   coverageCode: "123123",
        //   planCode: confirmDetailsInfo?.cardInformation.planType || '',
        // },
        fileAttachment:
          Array.isArray(loaRequestInfo?.documents) &&
          loaRequestInfo.documents.length > 0
            ? [
                {
                  file: loaRequestInfo.documents.reduce<File[]>(
                    (acc, doc: File | LoaDocument | unknown) => {
                      if (doc instanceof File) {
                        acc.push(doc);
                      } else if (isLoaDocument(doc)) {
                        acc.push(doc.file);
                      }
                      return acc;
                    },
                    []
                  ),
                },
              ]
            : undefined, //multi
        //       fileAttachment:
        // Array.isArray(loaRequestInfo?.documents) && loaRequestInfo.documents.length > 0
        //   ? [{ file: [loaRequestInfo.documents[0]] }]
        //   : undefined, //single
      });
    }
  }, [
    confirmDetailsInfo,
    loaRequestInfo,
    isDependentAccount,
    authUser,
    selectedExternalId,
  ]);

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
        <div className="loa-request-details-container">
          <div className="loa-request-details-container-title-section">
            <IonLabel className="loa-request-details-container-title">
              Requestor
            </IonLabel>
          </div>
          <div className="loa-request-details-container-content mn-flex column">
            <MNKeyValuePair
              className="custom-item"
              keyText={
                isDependentAccount ? "Dependent Account" : "Principal Account"
              }
              value={confirmDetailsInfo?.requestor.name}
              useCustomStyle={true}
            />
            <MNKeyValuePair
              className="custom-item"
              keyText={"LOA Request Type"}
              value={
                loaRequestType?.title === null ? "" : loaRequestType?.title
              }
              useCustomStyle={true}
            />
            {loaRequestType?.value === "procedure" && (
              <MNKeyValuePair
                className="custom-item"
                keyText={"Selected Procedure"}
                value={loaRequestInfo?.procedure || ""}
                useCustomStyle={true}
              />
            )}
          </div>
        </div>
      </div>
      <div className="mn-flex accordion member-info">
        <MNAccordionWrapper
          title="Member Information"
          defaultOpen={false}
          updateSwiperHeight={updateSwiperHeight}
        >
          <div className="mn-flex column gap-16">
            <b>Requesting For</b>
            <MemberInfo type={"member"} />
          </div>
        </MNAccordionWrapper>
      </div>

      <div className="mn-flex accordion card-info">
        <MNAccordionWrapper
          title="Card Information"
          defaultOpen={false}
          updateSwiperHeight={updateSwiperHeight}
        >
          <div className="mn-flex column gap-16">
            <MemberInfo type={"card"} />
          </div>
        </MNAccordionWrapper>
      </div>
      <LoaRequestInformation updateSwiperHeight={updateSwiperHeight} />
      <RequestSummaryButtons />
    </div>
  );
};

export default LoaRequestSummary;

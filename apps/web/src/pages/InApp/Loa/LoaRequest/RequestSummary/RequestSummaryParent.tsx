import { IonLabel } from "@ionic/react";
import "./RequestSummaryParent.scss";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import LoaRequestInformation from "./LoaRequestInformation/LoaRequestInformation";
import RequestSummaryButtons from "./RequestSummaryButtons/RequestSummaryButtons";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MemberInfo from "./MemberInfo/MemberInfo";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useEffect } from "react";
import { useAuthStore } from "stores/global/auth";

interface RequestSummaryProps {
  updateSwiperHeight?: () => void;
}

interface LoaDocument {
  file: File;
  id?: string;
  name?: string;
}

const RequestSummaryParent = ({ updateSwiperHeight }: RequestSummaryProps) => {
  const { 
    confirmDetailsInfo,
    loaRequestInfo,
    loaRequestType,
    setSubmitLoaAPIInfo,
    selectedExternalId,
  } = useLoaRequestInfoStore();
  const { isDependentAccount, authUser } = useAuthStore();
  const breakpoint = useBreakpoint();

  // console.log(submitLoaInfo,'--pqpqpqpq')

  // useEffect(() => {
  //   if (confirmDetailsInfo && loaRequestInfo) {
  //     setSubmitLoaInfo({
  //       requestor: {
  //         name: confirmDetailsInfo.requestor.name,
  //         accountType: confirmDetailsInfo.requestor.accountType
  //       },
  //       memberInformation: {
  //         firstName: confirmDetailsInfo.memberInformation.firstName,
  //         middleName: confirmDetailsInfo.memberInformation.middleName,
  //         lastName: confirmDetailsInfo.memberInformation.lastName,
  //         suffix: confirmDetailsInfo.memberInformation.suffix,
  //         gender: confirmDetailsInfo.memberInformation.gender,
  //         dateOfBirth: confirmDetailsInfo.memberInformation.dateOfBirth
  //       },
  //       cardInformation: {
  //         policyNumber: confirmDetailsInfo.cardInformation.policyNumber,
  //         cardNumber: confirmDetailsInfo.cardInformation.cardNumber,
  //         planType: confirmDetailsInfo.cardInformation.planType,
  //         accountType: confirmDetailsInfo.cardInformation.accountType,
  //         mobileNumber: confirmDetailsInfo.cardInformation.mobileNumber,
  //         emailAddress: confirmDetailsInfo.cardInformation.emailAddress,
  //         principalAccount: confirmDetailsInfo.cardInformation.principalAccount
  //       },
  //       hospitalName: loaRequestInfo.hospitalName,
  //       specialization: loaRequestInfo.specialization,
  //       physician: loaRequestInfo.physician,
  //       dateOfAvailment: loaRequestInfo.dateOfAvailment,
  //       chiefComplaint: loaRequestInfo.chiefComplaint,
  //       procedure: loaRequestInfo.procedure,
  //       documents: loaRequestInfo.documents
  //     });
  //   }
  // }, [confirmDetailsInfo, loaRequestInfo]);

  //   const dummyLoaRequest: SubmitLoaRequest = {
  //     dto: {
  //       requestType: loaRequestInfo?.procedure || '' ,
  //       policyNumber: confirmDetailsInfo?.cardInformation.policyNumber || '',
  //       externalMediflexId: isDependentAccount
  //       ? authUser?.profile?.id || ""
  //       : selectedExternalId || "",
  //       requestorExternalId: authUser?.profile.id || "",
  //       procedureCode: loaRequestInfo?.cptCode || '',
  //       procedureDescription: loaRequestInfo?.procedure || '' ,
  //       diagnosesCode: "",
  //       diagnosesDescription: "",
  //       chiefComplaint: loaRequestInfo?.chiefComplaint || '' ,
  //       facilityCode: loaRequestInfo?.hospitalName || '' ,
  //       physicianCode: "",
  //       physicianName: loaRequestInfo?.physician || '',
  //       physicianSpecialization: loaRequestInfo?.specialization || '',
  //       amount: 0,
  //       coverageCode: "",
  //       planCode: confirmDetailsInfo?.cardInformation.planType || '',
  //     },
  //     fileAttachment: Array.isArray(loaRequestInfo?.documents) && loaRequestInfo.documents.length > 0
  //     ? [{ file: loaRequestInfo.documents }]
  //     : undefined,
  // };

  // console.log(dummyLoaRequest,'--hgnggg')

  const isLoaDocument = (doc: unknown): doc is LoaDocument => {
    return Boolean(doc && typeof doc === 'object' && 'file' in doc && doc.file instanceof File);
};

  useEffect(() => {
    if (confirmDetailsInfo && loaRequestInfo) {
      setSubmitLoaAPIInfo({
        dto: {
          requestType: loaRequestInfo?.procedure || "",
          policyNumber: confirmDetailsInfo?.cardInformation.policyNumber || "",
          externalMediflexId: isDependentAccount
            ? authUser?.profile?.id || ""
            : selectedExternalId || "",
          requestorExternalId: authUser?.profile.id || "",
          procedureCode: loaRequestInfo?.cptCode || "",
          procedureDescription: loaRequestInfo?.procedure || "",
          diagnosesCode: "",
          diagnosesDescription: "",
          chiefComplaint: loaRequestInfo?.chiefComplaint || "",
          facilityCode: loaRequestInfo?.hospitalName || "",
          physicianCode: "",
          physicianName: loaRequestInfo?.physician || "",
          physicianSpecialization: loaRequestInfo?.specialization || "",
          amount: 0,
          coverageCode: "",
          planCode: confirmDetailsInfo?.cardInformation.planType || "",
        },
        fileAttachment: 
        Array.isArray(loaRequestInfo?.documents) && 
        loaRequestInfo.documents.length > 0
          ? [{
              file: loaRequestInfo.documents.reduce<File[]>((acc, doc: File | LoaDocument | unknown) => {
                if (doc instanceof File) {
                  acc.push(doc);
                } else if (isLoaDocument(doc)) {
                  acc.push(doc.file);
                }
                return acc;
              }, [])
            }]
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
              keyText={isDependentAccount? "Dependent Account":"Principal Account"}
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

export default RequestSummaryParent;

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
import "./LoaRequestSummary.scss";
import { /*awsUploadFileToS3,*/ formatToTitleCase } from "utils/lib/common";
// import { LoaFileAttachment } from "services/loa-reimbursement/loaRequest";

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
    facilityCode,
    physicianCode,
  } = useLoaRequestInfoStore();
  const { isDependentAccount, authUser, accountCode } = useAuthStore();
  const breakpoint = useBreakpoint();

  const isLoaDocument = (doc: unknown): doc is LoaDocument => {
    return Boolean(
      doc &&
        typeof doc === "object" &&
        "file" in doc &&
        doc.file instanceof File
    );
  };
  // console.log("loaRequestInfoaaaa--", loaRequestInfo?.specialization);

  // const uploadedDocuments = async (): Promise<LoaFileAttachment[] | undefined> => {
  //   if (!loaRequestInfo?.documents || loaRequestInfo.documents.length === 0) {
  //     return [];
  //   } else {
  //     await Promise.all(
  //       loaRequestInfo.documents.map(async (file) => {
  //         if (!file) return null;
  //         const uploadResult = await awsUploadFileToS3({
  //           file,
  //           prefix: `reimbursement/${confirmDetailsInfo?.cardInformation.policyNumber}`,
  //         });
  //         if (!uploadResult?.fileUrl) return null;
  //         return { file }; 
  //       })
  //     );
  //   }
  // };

  // useEffect(() => {
  //   const logUploadedDocuments = async () => {
  //     if (loaRequestInfo?.documents && loaRequestInfo?.documents.length > 0) {
  //       const uploadedDocuments = await Promise.all(
  //         loaRequestInfo?.documents.map(async (file) => {
  //           const uploadResult = await awsUploadFileToS3({
  //             file,
  //             prefix: `reimbursement/${confirmDetailsInfo?.cardInformation.policyNumber}`,
  //           });
  //           return {
  //             name: file.name,
  //             size: file.size,
  //             url: uploadResult?.fileUrl || "",
  //           };
  //         })
  //       );
  //       console.log("Uploaded documents (auto-logged):", uploadedDocuments);
  //     }
  //   };
  //   logUploadedDocuments();
  // }, [loaRequestInfo?.documents ]);

  useEffect(() => {   
    if (confirmDetailsInfo && loaRequestInfo) {
      setSubmitLoaAPIInfo({
        dto: {
          requestType: formatToTitleCase(loaRequestType?.name) || "",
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
          facilityCode: facilityCode || 0,
          physicianCode: physicianCode || "",
          physicianName: loaRequestInfo?.physician || "",
          physicianSpecialization: loaRequestInfo?.specialization || "",
          amount: 0,
          coverageCode: formatToTitleCase(loaRequestType?.name) || "",
          planCode: confirmDetailsInfo?.cardInformation.plan?.code || "",
          accountCode: accountCode || "",
        },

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
            : undefined,
      });
    }
  // const prepareAndSubmit = async () => {
  //   if (confirmDetailsInfo && loaRequestInfo) {
  //     const attachments = await uploadedDocuments();

  //     setSubmitLoaAPIInfo({
  //       dto: {
  //         requestType: formatToTitleCase(loaRequestType?.name) || "",
  //           policyNumber: confirmDetailsInfo?.cardInformation.policyNumber || "",
  //           externalMediflexId: isDependentAccount
  //             ? authUser?.profile?.id || ""
  //             : selectedExternalId || "",
  //           requestorExternalId: authUser?.profile.id || "",
  //           procedureCode: loaRequestInfo?.cptCode || "",
  //           procedureDescription: loaRequestInfo?.procedure || "",
  //           diagnosesCode: "",
  //           diagnosesDescription: "",
  //           chiefComplaint: loaRequestInfo?.chiefComplaint || "",
  //           facilityCode: facilityCode || 0,
  //           physicianCode: physicianCode || "",
  //           physicianName: loaRequestInfo?.physician || "",
  //           physicianSpecialization: loaRequestInfo?.specialization || "",
  //           amount: 0,
  //           coverageCode: formatToTitleCase(loaRequestType?.name) || "",
  //           planCode: confirmDetailsInfo?.cardInformation.plan?.code || "",
  //           accountCode: accountCode || "",
  //         },
  //         fileAttachment: attachments,
  //       });
  //     }
  //   };

  //   prepareAndSubmit();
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
              value={loaRequestType?.name === null ? "" : loaRequestType?.name}
              useCustomStyle={true}
            />
            {loaRequestType?.name?.toLowerCase() === "procedure" && (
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

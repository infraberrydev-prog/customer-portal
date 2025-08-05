import { useBreakpoint } from "utils/global";
import "./LoaViewDetails.scss";
import { IonIcon, IonLabel, IonSpinner } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import dayjs from "dayjs";
// import MNPreviewFile from "components/MNPreviewFile/MNPreviewFile";
import { useParams } from "react-router-dom";
import MNBackButton from "components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { MNButton } from "components/MNButton/MNButton";
import { DownloadIcon } from "assets/index";
import { eyeOutline } from "ionicons/icons";
// import { useAuthStore } from "stores/global/auth";
import { useQuery } from "@tanstack/react-query";
import { getViewLoaDetails } from "services/loa-reimbursement/loaRequest";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { formatToTitleCase } from "utils/lib/common";
// import { sampleDocuments } from "../../LoaRequest/dummy";
import MNPreviewFileS3 from "components/MNPreviewFileS3/MNPreviewFileS3";
import { useLoaTableStore } from "../LoaTable/LoaTableStore";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

const LoaViewDetails: React.FC = () => {
  const breakpoint = useBreakpoint();
  // const { authUser } = useAuthStore();
  const { id } = useParams();
  const isMobile = breakpoint !== "laptop";
  const { isOona } = useSubdomainStore();
  const { requestedForId } = useLoaTableStore();

  const {
    isLoading,
    isRefetching,
    isError,
    error,
    data: loaDetails,
  } = useQuery({
    queryKey: ["loaDetails", id],
    queryFn: () =>
      getViewLoaDetails({
        requestedForId: requestedForId || "",
        loaId: Number(id),
      }),
  });

  useMNDisplayError({
    isError,
    error,
  });

  const renderDocuments = () => {
    if (loaDetails?.data?.requestInformation?.attachments.length === 0) {
      return <IonLabel>No documents uploaded.</IonLabel>;
    }
    return loaDetails?.data?.requestInformation?.attachments.map(
      (attachment: { filename: string; fileUrl: string }, idx: number) => (
        <MNPreviewFileS3
          key={idx}
          file={{
            fileName: attachment.filename,
            filePath: attachment.fileUrl,
          }}
        />
      )
    );
  };

  const loaStatus =
    loaDetails?.data?.status?.description.toLocaleLowerCase() === "For Approval"
      ? "submitted"
      : loaDetails?.data?.status?.description.toLocaleLowerCase();

  return (
    <MNPageNavAnimation>
      {!isLoading && !isRefetching ? (
        <div
          className={`loa-view-details-container mn-flex column ${breakpoint}`}
        >
          <MNBackButton label="Back" />
          <div
            className={`loa-view-details-container-page ${breakpoint} mn-flex column gap-16`}
          >
            <div className="loa-view-details-title-desc mn-flex gap-32 dark">
              <div className="mn-flex column gap-8">
                <IonLabel className="loa-view-details-title mn-font-lg bold">
                  {`${loaDetails?.data.coverageType} ${
                    loaDetails?.data.loaNumber !== "-"
                      ? `#${loaDetails?.data.loaNumber}`
                      : loaDetails?.data.loaNumber
                  }`}
                </IonLabel>
                {/* <div className={` mn-status-container ${status.toLowerCase()}`}> */}
                <div className={` mn-status-container ${loaStatus}`}>
                  {loaStatus}
                </div>
                {/* <IonLabel className="mn-text description">
                  {" "}
                  Review your LOA request details and submit the request.{" "}
                </IonLabel> */}
              </div>
              <div className="mn-flex column w-full gap-32">
                {/* <div className="loa-request-details-container-title-section">
                <IonLabel className="loa-request-details-container-title">
                  LOA Request Details
                </IonLabel>
              </div> */}
                <div className="loa-view-details-container-content mn-flex column gap-16">
                  <MNKeyValuePair
                    className="custom-item"
                    keyText={"LOA Request Type"}
                    value={loaDetails?.data.coverageType}
                    useCustomStyle={true}
                  />
                  <div className="mn-flex column gap-4">
                    <MNKeyValuePair
                      className="custom-item"
                      keyText={"Requested By"}
                      value={formatToTitleCase(
                        loaDetails?.data?.requestedBy.name || ""
                      )}
                      useCustomStyle={true}
                    />
                    <IonLabel className="mn-text description">
                      {loaDetails?.data?.requestedBy.memberType || ""}
                      {loaDetails?.data?.requestedBy.memberType?.toLowerCase() ===
                      "principal"
                        ? " Account"
                        : ""}
                    </IonLabel>
                  </div>
                  <MNKeyValuePair
                    className="custom-item"
                    keyText={"Requested Date"}
                    value={
                      loaDetails?.data?.requestedDate
                        ? dayjs(loaDetails.data.requestedDate)
                            .format("DD-MMM-YYYY")
                            .toUpperCase()
                        : ""
                    }
                    useCustomStyle={true}
                  />
                  {loaStatus === "declined" && (
                    <MNKeyValuePair
                      className="custom-item"
                      keyText={"Reason for Decline"}
                      value={loaDetails?.data?.statusReason || ""}
                      useCustomStyle={true}
                    />
                  )}
                  {loaStatus === "approved" && (
                    <div className="mn-flex column gap-8">
                      <IonLabel className="mn-text no-weight-16 medium">
                        You can view your LOA by clicking on the “View LOA”
                        button.
                      </IonLabel>
                      <div className={`mn-flex row gap-4`}>
                        <MNButton
                          // size="medium"
                          color="primary"
                          fill="outline"
                          className={breakpoint}
                          onClick={() => {
                            const attachments =
                              loaDetails?.data?.requestInformation
                                ?.approvedAttachement;
                            if (attachments && attachments.length > 0) {
                              const latestAttachment =
                                attachments[attachments.length - 1];
                              window.open(latestAttachment.fileUrl, "_blank");
                            }
                          }}
                        >
                          <IonIcon
                            className="custom-margin"
                            icon={eyeOutline}
                          />
                          <IonLabel className="next-text">View LOA</IonLabel>
                        </MNButton>
                        <MNButton
                          fill="outline"
                          color="primary"
                          className={breakpoint}
                          // size="medium"
                          onClick={() => {
                            const attachments =
                              loaDetails?.data?.requestInformation
                                ?.approvedAttachement;
                            if (attachments && attachments.length > 0) {
                              const latestAttachment =
                                attachments[attachments.length - 1];

                              // Create a temporary anchor element to trigger download
                              const link = document.createElement("a");
                              link.href = latestAttachment.fileUrl;
                              link.download =
                                latestAttachment.filename || "LOA_document.pdf";
                              link.target = "_blank";
                              document.body.appendChild(link);
                              link.click();
                              document.body.removeChild(link);
                            }
                          }}
                        >
                          <DownloadIcon className="custom-margin custom-style" />
                          <IonLabel className="next-text">
                            Download LOA
                          </IonLabel>
                        </MNButton>
                      </div>
                    </div>
                  )}
                </div>
                <div className="mn-flex gap-16 column">
                  <MNAccordionWrapper
                    title="LOA Request Information"
                    defaultOpen={false}
                  >
                    <div
                      className={`mn-flex column ${
                        isMobile ? "gap-8" : "gap-16"
                      }`}
                    >
                      <div
                        className={
                          isMobile ? "mn-flex column gap-8" : "member-info-row"
                        }
                      >
                        <MNKeyValuePair
                          keyText="Hospital Name"
                          className="no-ellipsis full-width"
                          value={
                            loaDetails?.data.requestInformation.hospital.name
                          }
                          useCustomStyle
                        />
                      </div>
                      <div className="mn-flex column gap-8">
                        <MNKeyValuePair
                          keyText="Physician"
                          className="no-ellipsis"
                          value={
                            "DR. " +
                            loaDetails?.data.requestInformation.physician.name
                          }
                          useCustomStyle
                        />
                      </div>
                      <div className="mn-flex column gap-8">
                        <MNKeyValuePair
                          keyText="Chief Complaint"
                          className="no-ellipsis"
                          value={
                            loaDetails?.data.requestInformation.chiefComplaint
                          }
                          useCustomStyle
                        />
                      </div>
                      {loaDetails?.data?.coverageType === "Procedure" && (
                        <>
                          <div className="mn-flex column gap-8">
                            <MNKeyValuePair
                              keyText="Procedure"
                              className="no-ellipsis"
                              value={
                                loaDetails?.data.requestInformation.procedure
                                  .cptDescription
                              }
                              useCustomStyle
                            />
                          </div>
                          <div className="mn-flex column gap-8">
                            <MNKeyValuePair
                              keyText="Uploaded Documents"
                              className="no-ellipsis"
                              value={renderDocuments()}
                              useCustomStyle
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </MNAccordionWrapper>
                  <MNAccordionWrapper
                    title="Member Information"
                    defaultOpen={false}
                  >
                    <div
                      className={`mn-flex column ${
                        isMobile ? "gap-8" : "gap-16"
                      }`}
                    >
                      <div
                        className={
                          isMobile ? "mn-flex column gap-8" : "member-info-row"
                        }
                      >
                        <MNKeyValuePair
                          keyText="First Name"
                          className="no-ellipsis"
                          value={formatToTitleCase(
                            loaDetails?.data.memberInformation.firstName
                          )}
                          useCustomStyle
                        />
                        <MNKeyValuePair
                          keyText="Middle Name"
                          className="no-ellipsis"
                          value={formatToTitleCase(
                            loaDetails?.data.memberInformation.middleName
                          )}
                          useCustomStyle
                        />
                      </div>
                      <div className={isMobile ? "" : "member-info-row"}>
                        <MNKeyValuePair
                          keyText="Last Name"
                          className="no-ellipsis"
                          value={formatToTitleCase(
                            loaDetails?.data.memberInformation.lastName
                          )}
                          useCustomStyle
                        />
                        {!isMobile && (
                          <MNKeyValuePair
                            keyText="Extension / Suffix"
                            className="no-ellipsis extend"
                            value={loaDetails?.data.memberInformation.suffix}
                            useCustomStyle
                          />
                        )}
                      </div>
                      <div
                        className={
                          isMobile ? "mn-flex gap-32" : "member-info-row"
                        }
                      >
                        {isMobile && (
                          <MNKeyValuePair
                            keyText="Extension / Suffix"
                            className="no-ellipsis extend"
                            value={loaDetails?.data.memberInformation.suffix}
                            useCustomStyle
                          />
                        )}
                        <MNKeyValuePair
                          keyText="Gender"
                          className="no-ellipsis"
                          value={loaDetails?.data.memberInformation.gender}
                          useCustomStyle
                        />
                        {!isMobile && (
                          <MNKeyValuePair
                            keyText="Date of Birth"
                            className="no-ellipsis"
                            value={loaDetails?.data.memberInformation.birthDate}
                            useCustomStyle
                          />
                        )}
                      </div>
                      {isMobile && (
                        <MNKeyValuePair
                          keyText="Date of Birth"
                          className="no-ellipsis"
                          value={loaDetails?.data.memberInformation.birthDate}
                          useCustomStyle
                        />
                      )}
                    </div>
                  </MNAccordionWrapper>
                  <MNAccordionWrapper
                    title="Card Information"
                    defaultOpen={false}
                  >
                    <div
                      className={`mn-flex column ${
                        isMobile ? "gap-8" : "gap-16"
                      }`}
                    >
                      <div
                        className={
                          isMobile ? "mn-flex column gap-8" : "member-info-row"
                        }
                      >
                        <MNKeyValuePair
                          keyText="Policy Number"
                          className="no-ellipsis"
                          value={loaDetails?.data.cardInformation.policyNumber}
                          useCustomStyle
                        />
                        <MNKeyValuePair
                          keyText="HMO Card Number"
                          className="no-ellipsis"
                          value={loaDetails?.data.cardInformation.cardNumber}
                          useCustomStyle
                        />
                      </div>
                      <div
                        className={
                          isMobile ? "mn-flex column gap-8" : "member-info-row"
                        }
                      >
                        <MNKeyValuePair
                          keyText="Account Type"
                          className="no-ellipsis"
                          value={loaDetails?.data.cardInformation.accountType}
                          useCustomStyle
                        />
                        <MNKeyValuePair
                          keyText={isOona ? "Plan" : "Plan Type"}
                          className="no-ellipsis"
                          value={loaDetails?.data.cardInformation.plan}
                          useCustomStyle
                        />
                      </div>
                      <div
                        className={
                          isMobile ? "mn-flex column gap-8" : "member-info-row"
                        }
                      >
                        <MNKeyValuePair
                          keyText="Mobile Number"
                          className="no-ellipsis"
                          value={
                            loaDetails?.data.cardInformation.mobileNumber
                              ? `+${loaDetails.data.cardInformation.mobileNumber}`
                              : ""
                          }
                          useCustomStyle
                        />
                        <MNKeyValuePair
                          keyText="Email Address"
                          className="no-ellipsis email"
                          value={loaDetails?.data.cardInformation.emailAdress}
                          useCustomStyle
                        />
                      </div>
                    </div>
                  </MNAccordionWrapper>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      )}
    </MNPageNavAnimation>
  );
};

export default LoaViewDetails;

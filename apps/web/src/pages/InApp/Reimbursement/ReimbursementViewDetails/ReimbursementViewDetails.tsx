import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./ReimbursementViewDetails.scss";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";

import { IonLabel, IonSpinner } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useQuery } from "@tanstack/react-query";
import { viewReimbursementDetails } from "services/loa-reimbursement/reimbursementRequest";
import { useParams } from "react-router-dom";
import MNPreviewFileS3 from "components/MNPreviewFileS3/MNPreviewFileS3";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import dayjs from "dayjs";
import { formatCurrency, formatToTitleCase } from "utils/lib/common";
import { DEFAULT_DATE_TIME_FORMAT } from "utils/lib/validations";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { isEmpty } from "lodash";

const ReimbursementViewDetails: React.FC = () => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { isOona } = useSubdomainStore();
  const { id } = useParams();

  const {
    isLoading,
    isRefetching,
    isError,
    error,
    data: reimbursementData,
  } = useQuery({
    queryKey: ["VIEW_REIMBURSEMENT"],
    queryFn: async () => {
      if (!id) return null;
      const fetchData = await viewReimbursementDetails({
        reimbursementId: id,
      });
      return fetchData;
    },
    retry: 0,
  });

  const showUsdAmount =
    reimbursementData?.currencyCodeForeign === "USD" &&
    !isEmpty(reimbursementData?.currencyCodeForeign) &&
    !isEmpty(reimbursementData?.amountForeign);

  useMNDisplayError({
    isError,
    error,
  });

  const renderDocuments = () => {
    if (
      !reimbursementData ||
      !reimbursementData.attachments ||
      reimbursementData.attachments.length === 0
    ) {
      return <IonLabel>No documents uploaded.</IonLabel>;
    }
    return reimbursementData.attachments.map(
      (
        attachment: { fileName: string; filePath: string; fileSize: string },
        idx: number
      ) => (
        <MNPreviewFileS3
          key={idx}
          file={{
            fileName: attachment.fileName,
            filePath: attachment.filePath,
            fileSize: attachment.fileSize,
          }}
        />
      )
    );
  };

  return (
    <MNPageNavAnimation>
      {!isLoading && !isRefetching ? (
        <div className={`reimbursement-details-page ${breakpoint}`}>
          <MNBackButton label="Back" />
          <div
            className={`reimbursement-details-container ${breakpoint} mn-flex column gap-16`}
          >
            <div className="mn-flex column gap-8">
              <div className="mn-flex row wrap items-center gap-8">
                <IonLabel className="reimbursement-details-form-title mn-font-lg bold">
                  {reimbursementData?.claimType}
                </IonLabel>
                <IonLabel className="reimbursement-details-form-title mn-font-lg bold">
                  {`#${id}`}
                </IonLabel>
              </div>
              <div
                className={`mn-status-container ${reimbursementData?.status.toLowerCase()}`}
              >
                {reimbursementData?.status}
              </div>
            </div>
            {reimbursementData?.status.toLowerCase() === "declined" && (
              <div className="mn-flex column gap-8">
                <MNKeyValuePair
                  keyText="Requested Date"
                  className="no-ellipsis"
                  value={reimbursementData.dateOfRequest}
                  useCustomStyle={true}
                />
                <MNKeyValuePair
                  keyText="Reason for Decline"
                  className="no-ellipsis"
                  value={reimbursementData.remarks}
                  useCustomStyle={true}
                />
              </div>
            )}
            <div className="reimbursement-view-details-container">
              {/* <div className="reimbursement-view-details-container-title-section">
              <IonLabel className="reimbursement-request-details-container-title">
                Requestor
              </IonLabel>
            </div> */}
              <MNAccordionWrapper title="Requestor" defaultOpen={true}>
                <div
                  className={`reimbursement-view-details-container-content mn-flex column 
                                ${isMobile ? "gap-8" : "gap-16"}`}
                >
                  <MNKeyValuePair
                    keyText={
                      reimbursementData?.principalDependentInfo.requestor.accountType.toLocaleLowerCase() ===
                      "principal"
                        ? `${reimbursementData?.principalDependentInfo.requestor.accountType} Account`
                        : reimbursementData?.principalDependentInfo.requestor
                            .accountType ?? ""
                    }
                    className="no-ellipsis"
                    value={formatToTitleCase(
                      reimbursementData?.principalDependentInfo.requestor
                        .name || ""
                    )}
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Reimbursement Type"
                    className="no-ellipsis"
                    value={reimbursementData?.claimType}
                    useCustomStyle={true}
                  />
                </div>
              </MNAccordionWrapper>
            </div>
            <>
              {reimbursementData?.status.toLowerCase() === "approved" && (
                <MNAccordionWrapper
                  title="Reimbursement Information"
                  defaultOpen={false}
                >
                  <div className="mn-flex column gap-8">
                    <div className={`mn-flex ${isMobile && "gap-32"}`}>
                      <MNKeyValuePair
                        keyText="Amount in PHP"
                        className="no-ellipsis"
                        value={formatCurrency(
                          String(reimbursementData.amount),
                          false,
                          reimbursementData.currencyCode
                        )}
                        useCustomStyle
                      />
                      {showUsdAmount && (
                        <MNKeyValuePair
                          keyText="Amount in USD"
                          className="no-ellipsis"
                          value={formatCurrency(
                            String(reimbursementData.amountForeign),
                            false,
                            reimbursementData.currencyCodeForeign || "USD"
                          )}
                          useCustomStyle
                        />
                      )}
                    </div>
                    <MNKeyValuePair
                      keyText="Reference Number"
                      className="no-ellipsis"
                      value={reimbursementData.reimbursementExternalId}
                      useCustomStyle
                    />
                    <MNKeyValuePair
                      keyText="Date and Time"
                      className="no-ellipsis"
                      value={dayjs(reimbursementData.dateUpdated)
                        .format(DEFAULT_DATE_TIME_FORMAT)
                        .replace(/-/g, "-")
                        .toUpperCase()}
                      useCustomStyle
                    />
                  </div>
                </MNAccordionWrapper>
              )}
              <MNAccordionWrapper
                title="Member Information"
                defaultOpen={false}
              >
                <div
                  className={`mn-flex column ${isMobile ? "gap-8" : "gap-16"}`}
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
                        reimbursementData?.principalDependentInfo
                          .memberInformation.firstName
                      )}
                      useCustomStyle
                    />
                    <MNKeyValuePair
                      keyText="Middle Name"
                      className="no-ellipsis"
                      value={formatToTitleCase(
                        reimbursementData?.principalDependentInfo
                          .memberInformation.middleName
                      )}
                      useCustomStyle
                    />
                  </div>
                  <div className={isMobile ? "" : "member-info-row"}>
                    <MNKeyValuePair
                      keyText="Last Name"
                      className="no-ellipsis"
                      value={formatToTitleCase(
                        reimbursementData?.principalDependentInfo
                          .memberInformation.lastName
                      )}
                      useCustomStyle
                    />
                    {!isMobile && (
                      <MNKeyValuePair
                        keyText="Extension / Suffix"
                        className="no-ellipsis extend"
                        value={
                          reimbursementData?.principalDependentInfo
                            .memberInformation.suffix
                        }
                        useCustomStyle
                      />
                    )}
                  </div>
                  <div
                    className={isMobile ? "mn-flex gap-32" : "member-info-row"}
                  >
                    {isMobile && (
                      <MNKeyValuePair
                        keyText="Extension / Suffix"
                        className="no-ellipsis extend"
                        value={
                          reimbursementData?.principalDependentInfo
                            .memberInformation.suffix
                        }
                        useCustomStyle
                      />
                    )}
                    <MNKeyValuePair
                      keyText="Gender"
                      className="no-ellipsis email"
                      value={
                        reimbursementData?.principalDependentInfo.memberInformation.gender?.toLowerCase() ===
                        "m"
                          ? "Male"
                          : "Female"
                      }
                      useCustomStyle
                    />
                    {!isMobile && (
                      <MNKeyValuePair
                        keyText="Date of Birth"
                        className="no-ellipsis"
                        value={
                          reimbursementData?.principalDependentInfo
                            .memberInformation.dateOfBirth
                        }
                        useCustomStyle
                      />
                    )}
                  </div>
                  {isMobile && (
                    <MNKeyValuePair
                      keyText="Date of Birth"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .memberInformation.dateOfBirth
                      }
                      useCustomStyle
                    />
                  )}
                </div>
              </MNAccordionWrapper>
              <MNAccordionWrapper title="Card Information" defaultOpen={false}>
                <div
                  className={`mn-flex column ${isMobile ? "gap-8" : "gap-16"}`}
                >
                  <div
                    className={
                      isMobile ? "mn-flex column gap-8" : "member-info-row"
                    }
                  >
                    <MNKeyValuePair
                      keyText="Policy Number"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.policyNumber
                      }
                      useCustomStyle
                    />
                    <MNKeyValuePair
                      keyText="HMO Card Number"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.cardNumber
                      }
                      useCustomStyle
                    />
                  </div>
                  <div
                    className={
                      isMobile ? "mn-flex column gap-8" : "member-info-row"
                    }
                  >
                    <MNKeyValuePair
                      keyText={isOona ? "Plan" : "Plan Type"}
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.plan?.description
                      }
                      useCustomStyle
                    />
                    <MNKeyValuePair
                      keyText="Account Type"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.accountType
                      }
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
                        reimbursementData?.principalDependentInfo
                          .cardInformation.mobileNumber
                          ? `+${reimbursementData.principalDependentInfo.cardInformation.mobileNumber}`
                          : ""
                      }
                      useCustomStyle
                    />
                    <MNKeyValuePair
                      keyText="Email Address"
                      className="no-ellipsis email"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.emailAddress
                      }
                      useCustomStyle
                    />
                  </div>
                </div>
              </MNAccordionWrapper>
              <MNAccordionWrapper title="Bank Information" defaultOpen={false}>
                <div
                  className={`mn-flex column ${isMobile ? "gap-8" : "gap-16"}`}
                >
                  <div
                    className={
                      isMobile ? "mn-flex column gap-8" : "member-info-row"
                    }
                  >
                    <MNKeyValuePair
                      keyText="Bank Name"
                      className="no-ellipsis bank-custom"
                      value={reimbursementData?.bankInfo.bankName}
                      useCustomStyle
                    />
                    <MNKeyValuePair
                      keyText="Account Number"
                      className="no-ellipsis"
                      value={reimbursementData?.bankInfo.accountNumber}
                      useCustomStyle
                    />
                  </div>
                  <MNKeyValuePair
                    keyText="Account Name"
                    className="no-ellipsis"
                    value={reimbursementData?.bankInfo.accountHolder}
                    useCustomStyle
                  />
                </div>
              </MNAccordionWrapper>
              <MNAccordionWrapper
                title="Uploaded Documents"
                defaultOpen={false}
              >
                <div className="mn-flex column gap-8">{renderDocuments()}</div>
              </MNAccordionWrapper>
            </>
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

export default ReimbursementViewDetails;

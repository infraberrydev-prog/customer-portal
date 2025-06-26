import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./ReimbursementViewDetails.scss";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";

import { IonLabel } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useQuery } from "@tanstack/react-query";
import { viewReimbursementDetails } from "services/loa-reimbursement/reimbursementRequest";
import { useParams } from "react-router-dom";
import MNPreviewFileS3 from "components/MNPreviewFileS3/MNPreviewFileS3";

const ReimbursementViewDetails: React.FC = () => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { id } = useParams();

  const {
    // isLoading,
    // isRefetching,
    // isError,
    // error,
    data: reimbursementData,
  } = useQuery({
    queryKey: ["VIEW_REIMBURSEMENT"],
    queryFn: async () => {
      if (!id) return null;
      const fetchData = await viewReimbursementDetails({
        reimbursementId: id,
      });
      if (fetchData) {
        //console.log(fetchData, "--fetchData");
      }

      return fetchData;
    },
    retry: 0,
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
      (attachment: { fileName: string; filePath: string }, idx: number) => (
        <MNPreviewFileS3
          key={idx}
          file={{
            fileName: attachment.fileName,
            filePath: attachment.filePath,
          }}
        />
      )
    );
  };

  return (
    <MNPageNavAnimation>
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
              <div className="reimbursement-view-details-container-content mn-flex column">
                <MNKeyValuePair
                  keyText={
                    reimbursementData?.principalDependentInfo.requestor.accountType.toLocaleLowerCase() ===
                    "principal"
                      ? `${reimbursementData?.principalDependentInfo.requestor.accountType} Account`
                      : reimbursementData?.principalDependentInfo.requestor
                          .accountType ?? ""
                  }
                  className="no-ellipsis"
                  value={
                    reimbursementData?.principalDependentInfo.requestor.name
                  }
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

          {isMobile ? (
            <>
              {reimbursementData?.status.toLowerCase() === "approved" && (
                <MNAccordionWrapper
                  title="Reimbursement Information"
                  defaultOpen={false}
                >
                  <div className="mn-flex column gap-8">
                    <MNKeyValuePair
                      keyText="Amount"
                      className="no-ellipsis"
                      value={`₱ ${Number(
                        reimbursementData.amount
                      ).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`}
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Reference Number"
                      className="no-ellipsis"
                      value={reimbursementData.reimbursementExternalId}
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Date"
                      className="no-ellipsis"
                      value={reimbursementData.dateUpdated}
                      useCustomStyle={true}
                    />
                  </div>
                </MNAccordionWrapper>
              )}

              <MNAccordionWrapper
                title="Member Information"
                defaultOpen={false}
              >
                <div className="mn-flex column gap-8">
                  <MNKeyValuePair
                    keyText="First Name"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo
                        .memberInformation.firstName
                    }
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Middle Name"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo
                        .memberInformation.middleName
                    }
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Last Name"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo
                        .memberInformation.lastName
                    }
                    useCustomStyle={true}
                  />
                  <div className="mn-flex gap-32">
                    <MNKeyValuePair
                      keyText="Extension / Suffix"
                      className="no-ellipsis extend"
                      value={
                        reimbursementData?.principalDependentInfo
                          .memberInformation.suffix
                      }
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Gender"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo.memberInformation.gender?.toLowerCase() ===
                        "m"
                          ? "Male"
                          : "Female"
                      }
                      useCustomStyle={true}
                    />
                  </div>
                  <MNKeyValuePair
                    keyText="Date of Birth"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo
                        .memberInformation.dateOfBirth
                    }
                    useCustomStyle={true}
                  />
                </div>
              </MNAccordionWrapper>

              <MNAccordionWrapper title="Card Information" defaultOpen={false}>
                <div className="mn-flex column gap-8">
                  <MNKeyValuePair
                    keyText="Policy Number"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo.cardInformation
                        .policyNumber
                    }
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="HMO Card Number"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo.cardInformation
                        .cardNumber
                    }
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Plan Type"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo.cardInformation
                        .plan?.description
                    }
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Account Type"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo.cardInformation
                        .accountType
                    }
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Mobile Number"
                    className="no-ellipsis"
                    value={
                      reimbursementData?.principalDependentInfo.cardInformation
                        .mobileNumber
                    }
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Email Address"
                    className="no-ellipsis email"
                    // value={
                    //   reimbursementData?.principalDependentInfo.cardInformation
                    //     .emailAddress
                    // }
                    value={"cabanerorealynkelly@yopmail.com"}
                    useCustomStyle={true}
                  />
                </div>
              </MNAccordionWrapper>

              <MNAccordionWrapper title="Bank Information" defaultOpen={false}>
                <div className="mn-flex column gap-8">
                  <MNKeyValuePair
                    keyText="Bank Name"
                    className="no-ellipsis bank-custom"
                    value={reimbursementData?.bankInfo.bankName}
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    // keyText={isOona ? "Policy Number" : "Account Number"}
                    keyText={"Account Number"}
                    className="no-ellipsis"
                    value={reimbursementData?.bankInfo.accountNumber}
                    useCustomStyle={true}
                  />
                  <MNKeyValuePair
                    keyText="Account Name"
                    className="no-ellipsis"
                    value={reimbursementData?.bankInfo.accountHolder}
                    useCustomStyle={true}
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
          ) : (
            <>
              {reimbursementData?.status.toLowerCase() === "approved" && (
                <MNAccordionWrapper
                  title="Reimbursement Information"
                  defaultOpen={false}
                >
                  <div className="mn-flex column gap-8">
                    <MNKeyValuePair
                      keyText="Amount"
                      className="no-ellipsis"
                      value={`₱ ${Number(
                        reimbursementData.amount
                      ).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`}
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Reference Number"
                      className="no-ellipsis"
                      value={reimbursementData.reimbursementExternalId}
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Date"
                      className="no-ellipsis"
                      value={reimbursementData.dateUpdated}
                      useCustomStyle={true}
                    />
                  </div>
                </MNAccordionWrapper>
              )}

              <MNAccordionWrapper
                title="Member Information"
                defaultOpen={false}
              >
                <div className="mn-flex column gap-16">
                  <div className="member-info-row">
                    <MNKeyValuePair
                      keyText="First Name"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .memberInformation.firstName
                      }
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Middle Name"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .memberInformation.middleName
                      }
                      useCustomStyle={true}
                    />
                  </div>
                  <div className="member-info-row">
                    <MNKeyValuePair
                      keyText="Last Name"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .memberInformation.lastName
                      }
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Extension / Suffix"
                      className="no-ellipsis extend"
                      value={
                        reimbursementData?.principalDependentInfo
                          .memberInformation.suffix
                      }
                      useCustomStyle={true}
                    />
                  </div>
                  <div className="member-info-row">
                    <MNKeyValuePair
                      keyText="Gender"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo.memberInformation.gender?.toLowerCase() ===
                        "m"
                          ? "Male"
                          : "Female"
                      }
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Date of Birth"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .memberInformation.dateOfBirth
                      }
                      useCustomStyle={true}
                    />
                  </div>
                </div>
              </MNAccordionWrapper>

              <MNAccordionWrapper title="Card Information" defaultOpen={false}>
                <div className="mn-flex column gap-16">
                  <div className="member-info-row">
                    <MNKeyValuePair
                      keyText="Policy Number"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.policyNumber
                      }
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="HMO Card Number"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.cardNumber
                      }
                      useCustomStyle={true}
                    />
                  </div>
                  <div className="member-info-row">
                    <MNKeyValuePair
                      keyText="Plan Type"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.plan?.description
                      }
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Account Type"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.accountType
                      }
                      useCustomStyle={true}
                    />
                  </div>
                  <div className="member-info-row">
                    <MNKeyValuePair
                      keyText="Mobile Number"
                      className="no-ellipsis"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.mobileNumber
                      }
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      keyText="Email Address"
                      className="no-ellipsis email"
                      value={
                        reimbursementData?.principalDependentInfo
                          .cardInformation.emailAddress
                      }
                      useCustomStyle={true}
                    />
                  </div>
                </div>
              </MNAccordionWrapper>

              <MNAccordionWrapper title="Bank Information" defaultOpen={false}>
                <div className="mn-flex column gap-16">
                  <div className="member-info-row">
                    <MNKeyValuePair
                      keyText="Bank Name"
                      className="no-ellipsis bank-custom"
                      value={reimbursementData?.bankInfo.bankName}
                      useCustomStyle={true}
                    />
                    <MNKeyValuePair
                      // keyText={isOona ? "Policy Number" : "Account Number"}
                      keyText={"Account Number"}
                      className="no-ellipsis"
                      value={reimbursementData?.bankInfo.accountNumber}
                      useCustomStyle={true}
                    />
                  </div>
                  <MNKeyValuePair
                    keyText="Account Name"
                    className="no-ellipsis"
                    value={reimbursementData?.bankInfo.accountHolder}
                    useCustomStyle={true}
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
          )}
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ReimbursementViewDetails;

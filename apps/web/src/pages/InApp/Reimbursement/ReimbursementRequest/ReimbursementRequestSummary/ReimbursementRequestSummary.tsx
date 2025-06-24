import "./ReimbursementRequestSummary.scss";
import { IonLabel, IonSpinner } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import {
  iSubmitReimbursementForm,
  StepComponentProps,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MNButton } from "components/MNButton/MNButton";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MemberInfo from "./ReimnbursementMemberInfo/MemberInfo";
import BankInfo from "./BankInfo/BankInfo";
import UploadedFiles from "./UploadedFiles/UploadedFiles";
import { useEffect, useState } from "react";
import { useAuthStore } from "stores/global/auth";
import {
  sendReimbursementRequest,
  submitReimbursementBERequest,
} from "services/loa-reimbursement/reimbursementRequest";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import {
  awsUploadFileToS3,
  fileToBase64,
  fileToBase64Reimbursement,
} from "utils/lib/common";
import { useFormsStore } from "stores/global/forms";
import { useMemberData } from "pages/InApp/Home/EmployeeView/MemberCard/provider";

interface ProcessedDocument {
  file: File;
  base64: string;
  type: string;
}

const ReimbursementRequestSummary = ({
  updateSwiperHeight,
}: StepComponentProps) => {
  const { isDependentAccount, authUser } = useAuthStore();
  const {
    reimbursementBankDetails,
    reimbursementBankDetailsInfo,
    reimbursementRequestor,
    reimbursementRequestType,
    reimbursementConfirmDetailsInfo,
    uploadedDocuments,
    submitReimbursementInfo,
    setSubmitReimbursementInfo,
    setSubmitReimbursementBEInfo,
    submitReimbursementBEInfo,
    selectedExternalId,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
  } = useReimbursementRequestInfoStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { setFormLoading } = useFormsStore();
  const memberData = useMemberData();
  // console.log("documents: ", uploadedDocuments);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setSubmitReimbursementInfo({
      firstName:
        reimbursementConfirmDetailsInfo?.memberInformation?.firstName ?? "",
      middleName:
        reimbursementConfirmDetailsInfo?.memberInformation?.middleName ?? "",
      lastName:
        reimbursementConfirmDetailsInfo?.memberInformation?.lastName ?? "",
      suffix: reimbursementConfirmDetailsInfo?.memberInformation?.suffix ?? "",
      gender: reimbursementConfirmDetailsInfo?.memberInformation?.gender ?? "",
      birthDate:
        reimbursementConfirmDetailsInfo?.memberInformation?.dateOfBirth ?? "",
      policyNumber:
        reimbursementConfirmDetailsInfo?.cardInformation?.policyNumber ?? "",
      cardNumber:
        reimbursementConfirmDetailsInfo?.cardInformation?.cardNumber ?? "",
      planType:
        reimbursementConfirmDetailsInfo?.cardInformation?.planType ?? "",
      accountType:
        reimbursementConfirmDetailsInfo?.cardInformation?.accountType ?? "",
      mobileNumber:
        reimbursementConfirmDetailsInfo?.cardInformation?.mobileNumber ?? "",
      emailAddress:
        reimbursementConfirmDetailsInfo?.cardInformation?.emailAddress ?? "",
      bankName: String(reimbursementBankDetails?.bankName ?? ""),
      accountNumber: reimbursementBankDetails?.accountNumber ?? "",
      accountName: reimbursementBankDetails?.accountHolder ?? "",
      documents: Array.isArray(uploadedDocuments?.documents)
        ? uploadedDocuments.documents
        : [],
      principalAccount: memberData.fullName,
      reimbursementType: reimbursementRequestType?.title ?? "",
    });
  }, [
    reimbursementRequestor,
    reimbursementBankDetailsInfo,
    reimbursementConfirmDetailsInfo,
    reimbursementRequestType,
    uploadedDocuments,
  ]);

  const handleNext = async (data: iSubmitReimbursementForm) => {
    if (isSubmitting) return; // Prevent double click
    setIsSubmitting(true);

    try {
      // Convert documents to base64
      const documentsWithBase64 = await Promise.all(
        data.documents.map(async (doc): Promise<ProcessedDocument> => {
          const docType = doc.type || "image/png";
          if ("url" in doc) {
            const response = await fetch(doc.url);
            const blob = await response.blob();
            const file = new File([blob], doc.name, { type: docType });
            const base64Content = await fileToBase64Reimbursement(file);
            return {
              file,
              base64: base64Content,
              type: docType,
            };
          }
          // Handle direct File object
          return {
            file: doc,
            base64: await fileToBase64(doc),
            type: docType,
          };
        })
      );

      const uploadedDocuments = await Promise.all(
        documentsWithBase64.map(async ({ file, type }) => {
          const uploadResult = await awsUploadFileToS3({
            file,
            prefix: `reimbursement/${data.policyNumber}`,
          });

          return {
            name: file.name,
            size: file.size,
            type,
            url: uploadResult?.fileUrl || "",
          };
        })
      );

      const documentsList = uploadedDocuments
        .map(
          (doc, index) =>
            `<p>${index + 1}. ${doc.name} (${(doc.size / 1024 / 1024).toFixed(
              2
            )} MB)</p>`
        )
        .join("");

      // BE part
      setSubmitReimbursementBEInfo({
        requestorExternalId: authUser?.profile.id || "",
        requestorName: isDependentAccount
          ? reimbursementConfirmDetailsInfo?.requestor?.name || ""
          : memberData.fullName || "",
        patientExternalId: isDependentAccount
          ? authUser?.profile?.id || ""
          : selectedExternalId || "",
        patientName: isDependentAccount
          ? memberData.fullName || ""
          : [
              reimbursementConfirmDetailsInfo?.memberInformation.firstName ||
                "",
              reimbursementConfirmDetailsInfo?.memberInformation.middleName ||
                "",
              reimbursementConfirmDetailsInfo?.memberInformation.lastName || "",
              reimbursementConfirmDetailsInfo?.memberInformation.suffix || null,
            ].join(" ") || "",
        planCode:
          reimbursementConfirmDetailsInfo?.cardInformation.planType || "",
        hmoCardNumber: data?.cardNumber,
        policyNumber:
          reimbursementConfirmDetailsInfo?.cardInformation?.policyNumber || "",
        payorCode: authUser?.accountDetails?.payor?.code || "",
        payorName: authUser?.accountDetails?.payor?.description || "",
        accountType: data?.accountType,
        mobileNumber: data?.mobileNumber,
        email: data?.emailAddress,
        coverage: data?.reimbursementType,
        files: uploadedDocuments.map((doc) => ({
          filename: doc.name,
          filepath: doc.url,
        })),
      });

      const result = await submitReimbursementBERequest({
        requestorExternalId: authUser?.profile.id || "",
        requestorName: isDependentAccount
          ? reimbursementConfirmDetailsInfo?.requestor?.name || ""
          : authUser?.account?.name || "",
        patientExternalId: isDependentAccount
          ? authUser?.profile?.id || ""
          : selectedExternalId || "",
        patientName: isDependentAccount
          ? [
              authUser?.profile?.personal.firstName || "",
              authUser?.profile?.personal.middleName || "",
              authUser?.profile?.personal.lastName || "",
              authUser?.profile?.personal.suffix || null,
            ].join(" ") || ""
          : [
              reimbursementConfirmDetailsInfo?.memberInformation.firstName ||
                "",
              reimbursementConfirmDetailsInfo?.memberInformation.middleName ||
                "",
              reimbursementConfirmDetailsInfo?.memberInformation.lastName || "",
              reimbursementConfirmDetailsInfo?.memberInformation.suffix || null,
            ].join(" ") || "",
        planCode:
          reimbursementConfirmDetailsInfo?.cardInformation.planType || "",
        hmoCardNumber: data?.cardNumber,
        policyNumber:
          reimbursementConfirmDetailsInfo?.cardInformation?.policyNumber || "",
        payorCode: authUser?.accountDetails?.payor?.code || "",
        payorName: authUser?.accountDetails?.payor?.description || "",
        accountType: data?.accountType,
        mobileNumber: data?.mobileNumber,
        email: data?.emailAddress,
        coverage: data?.reimbursementType,
        files: uploadedDocuments.map((doc) => ({
          filename: doc.name,
          filepath: doc.url,
        })),
      });

      if (result.success) {
        const emailTemplate = `
      <p><b>Test Reimbursement Request</b></p>
      <p><b>Reimbursement ID: ${result.reimbursementId}</b></p>
      <p>Payor Code: ${authUser?.accountDetails?.payor?.code}</p>
      <p>Payor Name: ${authUser?.accountDetails?.payor?.description}</p>
      <p>Reimbursement Type: ${data?.reimbursementType}</p>
      <br/>
      <p><b>Member Information:</b></p>
      <p>First Name: ${data?.firstName}</p>
      <p>Middle Name: ${data?.middleName}</p>
      <p>Last Name: ${data?.lastName}</p>
      <p>Suffix: ${data?.suffix}</p>
      <p>Gender: ${data?.gender}</p>
      <p>Birth Date: ${data?.birthDate}</p>
      <br/>
      <p><b>Card Information:</b></p>
      <p>Card Number: ${data?.cardNumber}</p>
      <p>Plan Type: ${data?.planType}</p>
      <p>Account Type: ${data?.accountType}</p>
      <p>Mobile Number: ${data?.mobileNumber}</p>
      <p>Email Address: ${data?.emailAddress}</p>
      <br/>
      <p><b>Bank Information:</b></p>
      <p>Bank Name: ${data?.bankName}</p>
      <p>Account Number: ${data?.accountNumber}</p>
      <p>Account Name: ${data?.accountName}</p>
      <br/>
      <p><b>Uploaded Documents:</b></p>
      ${documentsList || "<p>No documents uploaded</p>"}
      <br/>
      <p>Regards,</p>
      <p>Mediflex Team</p>
      `;

        console.log(emailTemplate, "huasd");
        console.log(submitReimbursementBEInfo, "huasdaaaa");

        await sendReimbursementRequest({
          from: "testmdflx@yopmail.com",
          subject: `${
            authUser?.accountDetails?.payor?.description
          } Reimbursement Request of ${
            isDependentAccount
              ? reimbursementConfirmDetailsInfo?.requestor.name
              : memberData.fullName
          }`,
          html: emailTemplate,
          firstName: data.firstName,
          middleName: data.middleName,
          lastName: data.lastName,
          suffix: data.suffix,
          gender: data.gender,
          birthDate: data.birthDate,
          policyNumber: data.policyNumber,
          cardNumber: data.cardNumber,
          planType: data.planType,
          accountType: data.accountType,
          mobileNumber: data.mobileNumber,
          emailAddress: data.emailAddress,
          bankName: data.bankName,
          accountNumber: data.accountNumber,
          accountName: data.accountName,
          principalAccount: data.principalAccount,
          reimbursementType: data.reimbursementType,
          documents: uploadedDocuments.map((doc, index) => ({
            name: doc.name,
            size: doc.size,
            type: doc.type,
            url: doc.url,
            base64: documentsWithBase64[index].base64,
          })),
          reimbursementId: result.reimbursementId,
        });
        setFormLoading(false);
        setReimbursementCurrentStep(reimbursementCurrentStep + 1);
        // showToast("success", {
        //   message: `Successfully submitted`,
        // });
        // reset();
      } else {
        throw new Error(
          result.message || "Failed to submit reimbursement request"
        );
      }
    } catch (error) {
      console.error("Error sending email:", error);
      const errorResponse = error as AxiosError;
      console.log("contact us -- error -- ", errorResponse);
      showToast("error", {
        title: "Error",
        message: errorResponse.message,
      });
      setIsSubmitting(false);
    }
  };

  // const handleNextTest = () => {   // for testing UI without submit to SDP
  //   setReimbursementCurrentStep(reimbursementCurrentStep + 1);
  // }

  // console.log(authUser,'hasyyy')

  return (
    <div
      className={`reimbursement-request-summary-container mn-flex column  ${breakpoint}`}
    >
      <div className="reimbursement-request-summary-form-title-desc mn-flex gap-32 dark">
        <div className="mn-flex column gap-8">
          <IonLabel className="reimbursement-request-summary-form-title mn-font-lg bold">
            {" "}
            Request Summary{" "}
          </IonLabel>
          <IonLabel className="mn-text description">
            {" "}
            Review your Reimbursement request information and submit the
            request.{" "}
          </IonLabel>
        </div>
      </div>
      <div className="mn-flex column gap-16 reimbursement-request-summary-content">
        <div className="requestor">
          <div className="requestor-title"> Requestor </div>
          <div className="mn-flex column gap-8 requestor-content">
            <MNKeyValuePair
              className="custom-item mn-flex gap-8 no-ellipsis"
              keyText={isDependentAccount ? "Dependent" : "Principal"}
              value={
                isDependentAccount
                  ? reimbursementConfirmDetailsInfo?.requestor.name
                  : memberData.fullName
              }
              useCustomStyle={true}
            />
            <MNKeyValuePair
              className="row-item mn-flex gap-8 no-ellipsis"
              keyText={"Reimbursement Type"}
              value={reimbursementRequestType?.title}
              useCustomStyle={true}
            />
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
        <div className="mn-flex accordion card-info">
          <MNAccordionWrapper
            title="Bank Information"
            defaultOpen={false}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-16">
              <BankInfo />
            </div>
          </MNAccordionWrapper>
        </div>
        <div className="mn-flex accordion file-upload">
          <MNAccordionWrapper
            title="Uploaded Documents"
            defaultOpen={false}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-16">
              <UploadedFiles />
            </div>
          </MNAccordionWrapper>
        </div>
        <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
          <MNButton
            size="medium"
            color="primary"
            className={!isMobile ? "desktop-continue-button" : ""}
            onClick={() => {
              handleNext(submitReimbursementInfo as iSubmitReimbursementForm);
              //handleNextTest();   // for testing UI without submit request
            }}
            disabled={isSubmitting}
          >
            {!isSubmitting ? (
              <IonLabel className="next-text"> Submit </IonLabel>
            ) : (
              <div className="mn-flex gap-4">
                <IonSpinner color={"light"} style={{ width: 18, height: 18 }} />
                <IonLabel className="next-text"> Submit </IonLabel>
              </div>
            )}
          </MNButton>
          <MNButton
            className={
              !isMobile ? "desktop-continue-button neutral" : "neutral"
            }
            fill="outline"
            size="medium"
            onClick={() => {
              setReimbursementCurrentStep(reimbursementCurrentStep - 1);
            }}
          >
            <IonLabel className="previous-text"> Previous </IonLabel>
          </MNButton>
        </div>
      </div>
    </div>
  );
};

export default ReimbursementRequestSummary;

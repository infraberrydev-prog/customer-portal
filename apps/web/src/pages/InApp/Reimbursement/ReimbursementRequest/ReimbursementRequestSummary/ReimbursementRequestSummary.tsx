import "./ReimbursementRequestSummary.scss";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
// import { iReimbursementMemberDetails, dummyMemberDetails } from "../dummy";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { 
  iSubmitReimbursementForm, 
  StepComponentProps, 
  useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MNButton } from "components/MNButton/MNButton";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MemberInfo from "./MemberInfo/MemberInfo";
import BankInfo from "./BankInfo/BankInfo";
import UploadedFiles from "./UploadedFiles/UploadedFiles";
import { useEffect } from "react";
import { useAuthStore } from "stores/global/auth";
import { sendReimbursementRequest } from "services/loa-reimbursement/reimbursementRequest";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";

const ReimbursementRequestSummary = ({ updateSwiperHeight }: StepComponentProps) => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const { isDependentAccount } = useAuthStore();
  // const {authUser} = useAuthStore();
  const { 
    reimbursementBankDetailsInfo, 
    reimbursementRequestor, 
    reimbursementRequestType,
    reimbursementConfirmDetailsInfo, 
    uploadedDocuments, 
    submitReimbursementInfo,
    setSubmitReimbursementInfo 
  } = useReimbursementRequestInfoStore();
  //const memberDetails: iReimbursementMemberDetails = dummyMemberDetails[0];
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  //console.log("documents: ", uploadedDocuments);

  useEffect(() => {
    setSubmitReimbursementInfo({
      firstName: reimbursementConfirmDetailsInfo?.memberInformation?.firstName ?? '',
      middleName: reimbursementConfirmDetailsInfo?.memberInformation?.middleName ?? '',
      lastName: reimbursementConfirmDetailsInfo?.memberInformation?.lastName ?? '',
      suffix: reimbursementConfirmDetailsInfo?.memberInformation?.suffix ?? '',
      gender: reimbursementConfirmDetailsInfo?.memberInformation?.gender ?? '',
      birthDate: reimbursementConfirmDetailsInfo?.memberInformation?.dateOfBirth ?? '',
      policyNumber: reimbursementConfirmDetailsInfo?.cardInformation?.policyNumber ?? '',
      cardNumber: reimbursementConfirmDetailsInfo?.cardInformation?.cardNumber ?? '',
      planType: reimbursementConfirmDetailsInfo?.cardInformation?.planType ?? '',
      accountType: reimbursementConfirmDetailsInfo?.cardInformation?.accountType ?? '',
      mobileNumber: reimbursementConfirmDetailsInfo?.cardInformation?.mobileNumber ?? '',
      emailAddress: reimbursementConfirmDetailsInfo?.cardInformation?.emailAddress ?? '',
      bankName: String(reimbursementBankDetailsInfo?.bankName.label ?? ''),
      accountNumber: reimbursementBankDetailsInfo?.accountNumber ?? '',
      accountName: reimbursementBankDetailsInfo?.accountName ?? '',
      documents: Array.isArray(uploadedDocuments?.documents) 
      ? uploadedDocuments.documents 
      : [],
      principalAccount: isDependentAccount 
        ? "Dummy Principal Account" 
        : `${reimbursementConfirmDetailsInfo?.memberInformation?.firstName ?? ''} 
           ${reimbursementConfirmDetailsInfo?.memberInformation?.middleName ?? ''} 
           ${reimbursementConfirmDetailsInfo?.memberInformation?.lastName ?? ''} 
           ${reimbursementConfirmDetailsInfo?.memberInformation?.suffix ?? ''}`,
      reimbursementType: reimbursementRequestType?.title ?? ''
    });
  }, [reimbursementRequestor, reimbursementBankDetailsInfo, reimbursementConfirmDetailsInfo, reimbursementRequestType, uploadedDocuments]);

  useEffect(() => {
    console.log(submitReimbursementInfo)
  }, [submitReimbursementInfo]);

  const blobToBase64 = async (blobUrl: string): Promise<string> => {
    const response = await fetch(blobUrl);
    const blob = await response.blob();
  
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove the data URL prefix (e.g., "data:image/png;base64,")
        const base64Content = base64String.split(',')[1];
        resolve(base64Content);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleNext = async (data: iSubmitReimbursementForm) => {
    try {
      const documentsWithBase64 = await Promise.all(
        data.documents.map(async (doc) => ({
          name: doc.name,
          size: doc.size,
          type: doc.type,
          content: await blobToBase64(doc.url),
        }))
      );
      
      const documentsList = data?.documents.map((doc, index) => 
        `<p>${index + 1}. ${doc.name} (${(doc.size / 1024 / 1024).toFixed(2)} MB)</p>`
      ).join('');

      const emailTemplate = 
      `
      <p><b>Test Reimbursement Request,</b></p>
      <p>Reimburstment Type: ${data?.reimbursementType}</p>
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
      ${documentsList || '<p>No documents uploaded</p>'}
      <br/>
      <p>Regards,</p>
      <p>Mediflex Team</p>
      `;

      console.log(emailTemplate, 'huasd')
  
      await sendReimbursementRequest({
        from: "testmdflx@yopmail.com",
        subject: `Test Reimbursement Request of ${data?.firstName} ${data?.middleName} ${data?.lastName} ${data?.suffix}`,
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
        documents: documentsWithBase64
      });
      setCurrentStep(currentStep + 1);
      // showToast("success", {
      //   message: `Successfully submitted`,
      // });
      // reset();
      // setFormLoading(false);
    } catch (error) {
      console.error("Error sending email:", error);
      const errorResponse = error as AxiosError;
      console.log("contact us -- error -- ", errorResponse);
      showToast("error", {
        title: "Error",
        message: errorResponse.message,
      });
    }

  };

  // const handleNext = () => {
  //   setCurrentStep(currentStep + 1);
  // };

  return (
    <div className={`reimbursement-request-summary-container mn-flex column  ${breakpoint}`}>
      <div className="reimbursement-request-summary-form-title-desc mn-flex gap-32 dark">
        <div className="mn-flex column gap-8">
          <IonLabel className="reimbursement-request-summary-form-title mn-font-lg bold">
            {" "}
            Request Summary{" "}
          </IonLabel>
          <IonLabel className="mn-text description">
            {" "}
            Review your Reimbursement request information and submit the request.{" "}
          </IonLabel>
        </div>
      </div>
      <div className="mn-flex column gap-16 reimbursement-request-summary-content">
        {reimbursementRequestor && reimbursementRequestType && (
          <div className="requestor">
            <div className="requestor-title"> Requestor </div>
            <div className="mn-flex column gap-8 requestor-content">
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={reimbursementRequestor.type}
                value={reimbursementRequestor.name}
                useCustomStyle={true}
              />
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Reimbursement Type"}
                value={reimbursementRequestType.title}
                useCustomStyle={true}
              />
            </div>
          </div>
        )}

        <div className="mn-flex accordion member-info">
          <MNAccordionWrapper
            title="Member Information"
            defaultOpen={false}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-16">
              <b>Requesting For</b>
              <MemberInfo type={"member"}/>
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
              <MemberInfo type={"card"}/>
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
              // handleNext();
            }}
          >
            <IonLabel className="next-text"> Submit </IonLabel>
          </MNButton>
          <MNButton
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
            fill="outline"
            size="medium"
            onClick={() => {
              setCurrentStep(currentStep - 1);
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

import "./ReimbursementRequestSummary.scss";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { iReimbursementMemberDetails, dummyMemberDetails } from "../dummy";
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
import { useMNDialogStore } from "components/MNDialog/store";
import CancelRequestDialog from "./CancelRequestDialog/CancelRequestDialog";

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
  const { showDialog } = useMNDialogStore();
  const memberDetails: iReimbursementMemberDetails = dummyMemberDetails[0];
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  console.log("documents: ", uploadedDocuments);

 useEffect(() => {
  setSubmitReimbursementInfo({
    firstName: reimbursementConfirmDetailsInfo?.firstName ?? '',
    middleName: reimbursementConfirmDetailsInfo?.middleName ?? '',
    lastName: reimbursementConfirmDetailsInfo?.lastName ?? '',
    suffix: reimbursementConfirmDetailsInfo?.suffix ?? '',
    gender: reimbursementConfirmDetailsInfo?.gender ?? '',
    birthDate: reimbursementConfirmDetailsInfo?.birthDate ?? '',
    policyNumber: reimbursementConfirmDetailsInfo?.policyNumber ?? '',
    cardNumber: reimbursementConfirmDetailsInfo?.cardNumber ?? '',
    planType: reimbursementConfirmDetailsInfo?.planType ?? '',
    accountType: reimbursementConfirmDetailsInfo?.accountType ?? '',
    mobileNumber: reimbursementConfirmDetailsInfo?.mobileNumber ?? '',
    emailAddress: reimbursementConfirmDetailsInfo?.emailAddress ?? '',
    bankName: String(reimbursementBankDetailsInfo?.bankName.label ?? ''),
    accountNumber: reimbursementBankDetailsInfo?.accountNumber ?? '',
    accountName: reimbursementBankDetailsInfo?.accountName ?? '',
    documents: Array.isArray(uploadedDocuments) ? uploadedDocuments : [],
    principalAccount: isDependentAccount 
      ? "Dummy Principal Account" 
      : `${reimbursementConfirmDetailsInfo?.firstName ?? ''} ${reimbursementConfirmDetailsInfo?.middleName ?? ''} ${reimbursementConfirmDetailsInfo?.lastName ?? ''} ${reimbursementConfirmDetailsInfo?.suffix ?? ''}`,
    reimbursementType: reimbursementRequestType?.title ?? ''
  });
 }, [reimbursementRequestor, reimbursementBankDetailsInfo, reimbursementConfirmDetailsInfo, reimbursementRequestType, uploadedDocuments]);

 useEffect(() => {

  console.log(submitReimbursementInfo)
 }, [submitReimbursementInfo]);


  const handleNext = async (data: iSubmitReimbursementForm) => {
    try {
      const emailTemplate = 
      `
      <p>Test Reimbursement Request,</p>
      <br/>
      <p>reimburstmentType: ${data?.reimbursementType}</p>
      <p><b>Member Information:</b></p>
      <p>firstName: ${data?.firstName}</p>
      <p>middleName: ${data?.middleName}</p>
      <p>lastName: ${data?.lastName}</p>
      <p>suffix: ${data?.suffix}</p>
      <p>gender: ${data?.gender}</p>
      <p>birthDate: ${data?.birthDate}</p>
      <br/>
      <p><b>Card Information:</b></p>
      <p>cardNumber: ${data?.cardNumber}</p>
      <p>planType: ${data?.planType}</p>
      <p>accountType: ${data?.accountType}</p>
      <p>mobileNumber: ${data?.mobileNumber}</p>
      <p>emailAddress: ${data?.emailAddress}</p>
      <br/>
      <p><b>Bank Information:</b></p>
      <p>bankName: ${data?.bankName}</p>
      <p>accountNumber: ${data?.accountNumber}</p>
      <p>accountName: ${data?.accountName}</p>
      <br/>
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
        reimbursementType: data.reimbursementType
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
        message: `test error`,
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
            defaultOpen={true}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-16">
              <b>Requesting For</b>
              <MemberInfo memberDetails={memberDetails} type={"member"}/>
            </div>
          </MNAccordionWrapper>
        </div>

        <div className="mn-flex accordion card-info">
          <MNAccordionWrapper
            title="Card Information"
            defaultOpen={true}
            updateSwiperHeight={updateSwiperHeight}
          >
            <div className="mn-flex column gap-16">
              <MemberInfo memberDetails={memberDetails} type={"card"}/>
            </div>
          </MNAccordionWrapper>
        </div>

        <div className="mn-flex accordion card-info">
          <MNAccordionWrapper
            title="Bank Information"
            defaultOpen={true}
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
            defaultOpen={true}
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
              //setCurrentStep(currentStep - 1);
              showDialog({
                dialogComponent: (
                  <CancelRequestDialog />
                ),
                hideCloseBtn: true,
              });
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

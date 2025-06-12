import "./ReimbursementRequestSummary.scss";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { iReimbursementMemberDetails, dummyMemberDetails } from "../dummy";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { 
  // iSubmitReimbursementForm, 
  StepComponentProps, 
  useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MNButton } from "components/MNButton/MNButton";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MemberInfo from "./MemberInfo/MemberInfo";
import BankInfo from "./BankInfo/BankInfo";
import UploadedFiles from "./UploadedFiles/UploadedFiles";
import { useEffect } from "react";
// import { sendReimbursementRequest } from "services/loa-reimbursement/reimbursementrequest";
// import { useAuthStore } from "stores/global/auth";
// import { showToast } from "components/MNToastMessage/MNToastMessage";
// import { AxiosError } from "axios";

const ReimbursementRequestSummary = ({ updateSwiperHeight }: StepComponentProps) => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  // const {authUser} = useAuthStore();
  const { 
    reimbursementBankDetailsInfo, 
    reimbursementRequestor, 
    reimbursementRequestType, 
    uploadedDocuments, 
    // submitReimbursementInfo,
    setSubmitReimbursementInfo } 
    = useReimbursementRequestInfoStore();
  const memberDetails: iReimbursementMemberDetails = dummyMemberDetails[0];
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  console.log("documents: ", uploadedDocuments);

   useEffect(() => {
    setSubmitReimbursementInfo({
      requestorName: reimbursementRequestor?.name || "",
      reimbursementType: reimbursementRequestor?.type || "",
      bankName: reimbursementBankDetailsInfo?.bankName.label || "",
      accountNumber: reimbursementBankDetailsInfo?.accountNumber || "",
      amount: 100,
      reviewedBy: "Mediflex Team"
    });
   }, [reimbursementRequestor, reimbursementBankDetailsInfo]);

  // const handleNext = async (data: iSubmitReimbursementForm) => {
  //   try {
  //     const emailTemplate = `
  //       <p>Hello ${data.requestorName},</p>
  //       <br/>
  //       <p>Congratulations! Your Reimbursement Request for ${data.reimbursementType} has been approved.</p>
  //       <br/>
  //       <p><b>Request Details:</b></p>
  //       <p>Bank Name: ${data.bankName}</p>
  //       <p>Account Number: ${data.accountNumber}</p>
  //       <p>Account Name: ${data.requestorName}</p>
  //       <p>Amount: PHP ${data.amount}</p>
  //       <p>Reviewed By: ${data.reviewedBy}</p>
  //       <br/>
  //       <p>Thank you for choosing Mediflex for your healthcare needs!</p>
  //       <br/>
  //       <p>Regards,</p>
  //       <p>Mediflex Team</p>
  //     `;

  //     console.log(emailTemplate, 'huasd')
  
  //     await sendReimbursementRequest({
  //       from: "reimbursement_noreply@mediflex.ph",
  //       subject: "Reimbursement Request has been approved!",
  //       html: emailTemplate
  //     });
  //     setCurrentStep(currentStep + 1);
  //     // showToast("success", {
  //     //   message: `Successfully submitted`,
  //     // });
  //     // reset();
  //     // setFormLoading(false);
  //   } catch (error) {
  //     console.error("Error sending email:", error);
  //     const errorResponse = error as AxiosError;
  //     console.log("contact us -- error -- ", errorResponse);
  //     showToast("error", {
  //       title: "Error",
  //       message: `test error`,
  //     });
  //   }

  // };

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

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
              // handleNext(submitReimbursementInfo as iSubmitReimbursementForm);
              handleNext();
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

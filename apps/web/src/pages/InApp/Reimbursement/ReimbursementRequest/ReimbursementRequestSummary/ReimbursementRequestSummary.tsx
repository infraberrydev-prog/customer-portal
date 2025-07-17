import { IonLabel } from "@ionic/react";
import { AxiosError } from "axios";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { MNButton } from "components/MNButton/MNButton";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import {
  MemberDataForm,
  useMemberData,
} from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { useEffect } from "react";
import { submitReimbursementBERequest } from "services/loa-reimbursement/reimbursementRequest";
import { useAuthStore } from "stores/global/auth";
import { useFormsStore } from "stores/global/forms";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import {
  FileWithUrl,
  iSubmitReimbursementForm,
  StepComponentProps,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import BankInfo from "./BankInfo/BankInfo";
import "./ReimbursementRequestSummary.scss";
import MemberInfo from "./ReimnbursementMemberInfo/MemberInfo";
import UploadedFiles from "./UploadedFiles/UploadedFiles";
import { formatToTitleCase } from "utils/lib/common";
import { renameEmergencyForWindowPeriod } from "../dummy";
import { isPlanUnderWindowPeriod } from "utils/lib/planUtils";
import { fileToBase64Reimbursement } from "utils/lib/common";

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
    selectedExternalId,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
  } = useReimbursementRequestInfoStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { setFormLoading } = useFormsStore();
  const memberData = useMemberData() as MemberDataForm;

  const convertUploadedDocsToBase64 = async () => {
    const docs = uploadedDocuments?.documents ?? [];
    return Promise.all(
      docs.map(async (doc: FileWithUrl) => {
        const base64 = await fileToBase64Reimbursement(doc.file);
        return {
          filename: doc.name,
          fileBase64: base64,
        };
      })
    );
  };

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
      plan: {
        code:
          reimbursementConfirmDetailsInfo?.cardInformation?.plan?.code ?? "",
        description:
          reimbursementConfirmDetailsInfo?.cardInformation?.plan?.description ??
          "",
        addOn:
          reimbursementConfirmDetailsInfo?.cardInformation?.plan?.addOn ?? "",
      },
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
      principalAccount: memberData.nameOnCard,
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
    try {
      setFormLoading(true);
      const uploadedDocumentsBase64 = await convertUploadedDocsToBase64();
      // BE part
      setSubmitReimbursementBEInfo({
        requestorExternalId: authUser?.profile.id || "",
        requestorName: isDependentAccount
          ? reimbursementConfirmDetailsInfo?.requestor?.name || ""
          : memberData.nameOnCard || "",
        patientExternalId: isDependentAccount
          ? authUser?.profile?.id || ""
          : selectedExternalId || "",
        patientName: isDependentAccount
          ? memberData.nameOnCard || ""
          : [
              reimbursementConfirmDetailsInfo?.memberInformation.firstName ||
                "",
              reimbursementConfirmDetailsInfo?.memberInformation.middleName ||
                "",
              reimbursementConfirmDetailsInfo?.memberInformation.lastName || "",
              reimbursementConfirmDetailsInfo?.memberInformation.suffix || null,
            ].join(" ") || "",
        planCode:
          reimbursementConfirmDetailsInfo?.cardInformation.plan?.code || "",
        planDescription:
          reimbursementConfirmDetailsInfo?.cardInformation.plan?.description ||
          "",
        hmoCardNumber: data?.cardNumber,
        policyNumber:
          reimbursementConfirmDetailsInfo?.cardInformation?.policyNumber || "",
        payorCode: authUser?.accountDetails?.payor?.code || "",
        payorName: authUser?.accountDetails?.payor?.description || "",
        accountType: data?.accountType,
        mobileNumber: data?.mobileNumber,
        email: data?.emailAddress,
        coverage: data?.reimbursementType,
        // files: (uploadedDocuments?.documents ?? []).map((doc) => ({
        //   filename: doc.name,
        //   filepath: doc.url,
        // })),
        files: uploadedDocumentsBase64,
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
          reimbursementConfirmDetailsInfo?.cardInformation.plan?.code || "",
        planDescription:
          reimbursementConfirmDetailsInfo?.cardInformation.plan?.description ||
          "",
        hmoCardNumber: data?.cardNumber,
        policyNumber:
          reimbursementConfirmDetailsInfo?.cardInformation?.policyNumber || "",
        payorCode: authUser?.accountDetails?.payor?.code || "",
        payorName: authUser?.accountDetails?.payor?.description || "",
        accountType: data?.accountType,
        mobileNumber: data?.mobileNumber,
        email: data?.emailAddress,
        coverage: data?.reimbursementType,
        files: uploadedDocumentsBase64,
      });

      if (result.success) {
        setFormLoading(false);
        setReimbursementCurrentStep(reimbursementCurrentStep + 1);
      }
    } catch (error) {
      // console.error("Error sending email:", error);
      // const errorResponse = error as AxiosError;
      // console.log("contact us -- error -- ", errorResponse);
      const errorResponse = getApiErrorMsg(error as AxiosError);
      showToast("error", { message: errorResponse });
    } finally {
      setFormLoading(false);
    }
  };

  // const handleNextTest = () => {   // for testing UI without submit to SDP
  //   setReimbursementCurrentStep(reimbursementCurrentStep + 1);
  // }

  // console.log(authUser,'hasyyy')

  const isInWindowPeriod = isPlanUnderWindowPeriod(
    reimbursementRequestor?.plan,
    reimbursementRequestor?.policyStatus
  );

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
                  ? formatToTitleCase(
                      reimbursementConfirmDetailsInfo?.requestor.name
                    )
                  : formatToTitleCase(memberData.nameOnCard)
              }
              useCustomStyle={true}
            />
            <MNKeyValuePair
              className="row-item mn-flex gap-8 no-ellipsis"
              keyText={"Reimbursement Type"}
              value={renameEmergencyForWindowPeriod(
                isInWindowPeriod,
                reimbursementRequestType?.title ?? ""
              )}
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
            isFormComponent={true}
          >
            Submit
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

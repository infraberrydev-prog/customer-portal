import "./ReimbursementRequestSummary.scss";
import { useEffect } from "react";
import { IonLabel } from "@ionic/react";
import { formatToTitleCase } from "utils/lib/common";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { isPlanUnderWindowPeriod } from "utils/lib/planUtils";
import {
  iSubmitReimbursementForm,
  StepComponentProps,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import { renameEmergencyForWindowPeriod } from "../../utils";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { submitReimbursementBERequest } from "services/loa-reimbursement/reimbursementRequest";
import { useAuthStore } from "stores/global/auth";
import { useFormsStore } from "stores/global/forms";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { useMNDialogStore } from "components/MNDialog/store";
import { AxiosError } from "axios";
import { MNButton } from "components/MNButton/MNButton";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import BankInfo from "./BankInfo/BankInfo";
import MemberInfo from "./ReimbursementMemberInfo/MemberInfo";
import { uploadFiles } from "services/aws";
import { FileWithUrl } from "types/Global/file";
import { CUSTOMER_PORTAL_S3_PREFIX } from "types/Global/constants";
import { GenerateUploadPresignedUrlRequest } from "types/Global/aws";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import UploadedFiles from "./UploadedFiles/UploadedFiles";

const ReimbursementRequestSummary = ({
  updateSwiperHeight,
}: StepComponentProps) => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { isDependentAccount, authUser, authMultiplePolicy } = useAuthStore();
  const {
    reimbursementBankDetails,
    reimbursementBankDetailsInfo,
    reimbursementRequestor,
    reimbursementRequestType,
    reimbursementConfirmDetailsInfo,
    uploadedDocuments,
    submitReimbursementInfo,
    setSubmitReimbursementInfo,
    selectedExternalId,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
  } = useReimbursementRequestInfoStore();
  const { showDialog } = useMNDialogStore();
  const { setFormLoading } = useFormsStore();
  const { idCards } = useMemberCardStore();
  const payorData = idCards.memberCards.payorCard[0];

  useEffect(() => {
    const prepareAndSubmit = () => {
      setSubmitReimbursementInfo({
        firstName:
          reimbursementConfirmDetailsInfo?.memberInformation?.firstName ?? "",
        middleName:
          reimbursementConfirmDetailsInfo?.memberInformation?.middleName ?? "",
        lastName:
          reimbursementConfirmDetailsInfo?.memberInformation?.lastName ?? "",
        suffix:
          reimbursementConfirmDetailsInfo?.memberInformation?.suffix ?? "",
        gender:
          reimbursementConfirmDetailsInfo?.memberInformation?.gender ?? "",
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
            reimbursementConfirmDetailsInfo?.cardInformation?.plan
              ?.description ?? "",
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
        documents: uploadedDocuments?.documents ?? [],
        principalAccount: payorData.nameOnCard,
        reimbursementType: reimbursementRequestType?.title ?? "",
      });
    };
    prepareAndSubmit();
  }, [
    reimbursementRequestor,
    reimbursementBankDetailsInfo,
    reimbursementConfirmDetailsInfo,
    reimbursementRequestType,
    uploadedDocuments,
  ]);

  const reimbursementUploadedDocuments = async (
    filesWithUrl: FileWithUrl[]
  ) => {
    const fileMetaData: GenerateUploadPresignedUrlRequest[] = [];
    const files: File[] = [];

    filesWithUrl.forEach((f) => {
      fileMetaData.push({
        fileName: f.name,
        fileType: f.file.type,
        targetPath: CUSTOMER_PORTAL_S3_PREFIX.reimbursement,
        targetSubPath:
          reimbursementConfirmDetailsInfo?.cardInformation?.policyNumber ?? "",
        isPublic: false,
      });

      files.push(f.file);
    });
    return await uploadFiles(fileMetaData, files);
  };

  const handleNext = async (data: iSubmitReimbursementForm) => {
    try {
      setFormLoading(true);

      const uploadedFiles = await reimbursementUploadedDocuments(
        data?.documents ?? []
      );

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
        payorCode:
          (authMultiplePolicy && authMultiplePolicy[0]?.payorId[0]?.type) || "",
        payorName:
          (authMultiplePolicy && authMultiplePolicy[0]?.payorId[0]?.type) || "",
        // note: ^ BE needs to adjust appConfig response instead
        accountType: data?.accountType,
        mobileNumber: data?.mobileNumber,
        email: data?.emailAddress,
        coverage: data?.reimbursementType,
        files: uploadedFiles,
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
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError?.statusCode === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      } else {
        showToast("error", { message: errorResponse });
      }
    } finally {
      setFormLoading(false);
    }
  };

  // const handleNextTest = () => {   // for testing UI without submit to SDP
  //   setReimbursementCurrentStep(reimbursementCurrentStep + 1);
  // }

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
                  : formatToTitleCase(payorData.nameOnCard)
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

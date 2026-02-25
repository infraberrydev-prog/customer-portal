import "./ReimbursementConfirmDetails.scss";
import { useEffect } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import {
  StepComponentProps,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import MemberInfo from "../ReimbursementRequestSummary/ReimnbursementMemberInfo/MemberInfo";
import { useAuthStore } from "stores/global/auth";
// import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
// import ROUTES_URL from "routes/constants/routes";
import { getBankDetailsByExternalId } from "services/loa-reimbursement/reimbursementRequest";
import { isEmpty } from "lodash";
import { getPayorInfo } from "services/payors";
import { useQuery } from "@tanstack/react-query";
import { formatToTitleCase } from "utils/lib/common";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { AxiosError } from "axios";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";

const ReimbursementConfirmDetails = ({
  updateSwiperHeight,
}: StepComponentProps) => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { isDependentAccount, authUser, accountCode } = useAuthStore();
  // const { goTo } = useNavigateAnimation();
  const {
    reimbursementConfirmDetailsInfo,
    setReimbursementBankDetails,
    selectedExternalId,
    setReimbursementConfirmDetailsInfo,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
  } = useReimbursementRequestInfoStore();

  const { showDialog } = useMNDialogStore();
  const { idCards } = useMemberCardStore();
  const payorData = idCards.memberCards.payorCard[0];

  const { 
    isError,
    error,
    data: payorInfoDetails,
  } = useQuery({
    queryKey: [
      "GET_PAYOR_PROFILE_DETAILS",
      authUser?.profile?.id,
      selectedExternalId,
      accountCode,
    ],
    queryFn: async () => {
      const id = isDependentAccount
        ? authUser?.profile?.id
        : selectedExternalId;
      if (id) {
        const resp = await getPayorInfo({
          requestorExternalId: authUser?.profile?.id || "",
          memberExternalId: id || "",
          accountCode: accountCode || "",
        });
        return resp.data;
      }
      return null;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useMNDisplayError({
    isError,
    error,
  });

  const handleNext = async () => {
    try {
      if (authUser?.profile.id) {
        const bankDetails = await getBankDetailsByExternalId(
          authUser?.profile.id
        );
        if (!isEmpty(bankDetails)) {
          setReimbursementBankDetails(bankDetails.data);
        }
      }
    } catch (error) {
      // console.error("Error fetching bank details:", error);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError.statusCode === 440) {
        showDialog({ 
          dialogComponent: 
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />, 
          hideCloseBtn: true 
        });
      }
    }
    setReimbursementCurrentStep(reimbursementCurrentStep + 1);
  };

  useEffect(() => {
    if (
      reimbursementCurrentStep === 1 &&
      payorInfoDetails &&
      !isEmpty(payorInfoDetails)
    ) {
      setReimbursementConfirmDetailsInfo(payorInfoDetails);
    }
  }, [reimbursementCurrentStep, payorInfoDetails]);

  return (
    <div
      className={`confirm-reimbursement-details-container mn-flex column gap-32 ${breakpoint}`}
    >
      <div className="confirm-details-form-title-desc dark">
        <IonLabel className="confirm-details-form-title mn-font-lg bold">
          {" "}
          Confirm Member Information{" "}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please make sure that all information is correct{" "}
        </IonLabel>
      </div>
      {reimbursementConfirmDetailsInfo && (
        <div className="mn-flex column gap-16">
          <div className="requestor">
            <div className="requestor-title"> Requestor </div>
            <div className="mn-flex column requestor-content">
              <IonLabel className="mn-text">
                {isDependentAccount ? "Dependent" : "Principal Account"}
              </IonLabel>
              <IonLabel className="mn-text no-weight requestor-name">
                {isDependentAccount
                  ? formatToTitleCase(
                      reimbursementConfirmDetailsInfo.requestor.name
                    )
                  : formatToTitleCase(payorData.nameOnCard)}
              </IonLabel>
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
        </div>
      )}

      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          className={!isMobile ? "desktop-continue-button" : ""}
          onClick={() => {
            handleNext();
          }}
        >
          <IonLabel className="next-text">Next</IonLabel>
        </MNButton>
        <MNButton
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          fill="outline"
          size="medium"
          // onClick={() => {
          //   isDependentAccount
          //     ? goTo(ROUTES_URL.home.index)
          //     : setReimbursementCurrentStep(reimbursementCurrentStep - 1);
          // }} //single policy
          onClick={() => {
            setReimbursementCurrentStep(reimbursementCurrentStep - 1);
          }} //multiple policy
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ReimbursementConfirmDetails;

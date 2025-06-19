import "./ConfirmDetails.scss";
import { useEffect } from "react";
import { IonLabel } from "@ionic/react";
// import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
// import {
//   CARD_FIELDS,
//   dummyMemberDetails,
//   iLoaMemberDetails,
//   MEMBER_FIELDS,
// } from "../dummy";
import { useBreakpoint/*, getApiErrorMsg */} from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { getPayorInfo } from "services/payors";
// import { showToast } from "components/MNToastMessage/MNToastMessage";
// import { AxiosError } from "axios";
// import { queryClient } from "routes/RouterQuery";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import ROUTES_URL from "routes/constants/routes";
import MemberInfo from "../RequestSummary/MemberInfo/MemberInfo";
import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";

interface ConfirmDetailsProps {
  updateSwiperHeight?: () => void;
}

const ConfirmDetails = ({ updateSwiperHeight }: ConfirmDetailsProps) => {
  const { authUser, isDependentAccount } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { 
    currentStep, 
    setCurrentStep,
    displayCurrentStep,
    setDisplayCurrentStep, 
  } = useMNProgressStepperStore();
  const { 
    // loaRequestor,
    selectedExternalId,
    confirmDetailsInfo, 
    setConfirmDetailsInfo,
  } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  // const memberDetails: iLoaMemberDetails | undefined = isDependentAccount
  //   ? dummyMemberDetails[3] // Directly get dependent data
  //   : loaRequestor?.externalId !== undefined
  //   ? dummyMemberDetails[Number(loaRequestor.externalId)]
  //   : undefined;
  // -1 is implemented for array indexing, POC workaround will fix when integration
  const isMobile = breakpoint !== "laptop";

  console.log("requestorExternalId: ", authUser?.profile?.id);
  console.log("memberExternalId: ", selectedExternalId);

  const { data: payorInfoDetails } = useQuery({
    queryKey: ["GET_PAYOR_PROFILE_DETAILS", authUser?.profile?.id, selectedExternalId],
    queryFn: async () => {
      if (selectedExternalId) {
        const resp = await getPayorInfo({
          requestorExternalId: authUser?.profile?.id || "",
          memberExternalId: selectedExternalId || "",
        });
      return resp.data;
      }
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });
console.log("payor info: ", payorInfoDetails);
  useEffect(() => {
    if (currentStep === 1 && payorInfoDetails && !isEmpty(payorInfoDetails)) {
      setConfirmDetailsInfo(payorInfoDetails);
    }
  }, [currentStep, payorInfoDetails]);

  // const renderMemberFields = () => {
  //   if (!memberDetails) {
  //     return (
  //       <IonLabel className="mn-text">No member details available</IonLabel>
  //     );
  //   }

  //   const formatValue = (value: string | number | null | undefined): string => {
  //     if (value === null || value === undefined) return "";
  //     return String(value);
  //   };

  //   if (isMobile) {
  //     return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
  //       if (field.group === "special") {
  //         const nextField = MEMBER_FIELDS[index + 1];
  //         if (nextField?.group === "special") {
  //           acc.push(
  //             <div
  //               key={`special-row-${index}`}
  //               className="mn-flex confirm-identity-row"
  //             >
  //               <MNKeyValuePair
  //                 className="row-item mn-flex"
  //                 keyText={field.keyText}
  //                 value={formatValue(memberDetails[field.field])}
  //                 useCustomStyle={true}
  //               />
  //               <MNKeyValuePair
  //                 className="row-item mn-flex"
  //                 keyText={nextField.keyText}
  //                 value={formatValue(memberDetails[nextField.field])}
  //                 useCustomStyle={true}
  //               />
  //             </div>
  //           );
  //         }
  //       } else if (!field.group) {
  //         acc.push(
  //           <MNKeyValuePair
  //             key={`field-${index}`}
  //             className="row-item mn-flex"
  //             keyText={field.keyText}
  //             value={formatValue(memberDetails[field.field])}
  //             useCustomStyle={true}
  //           />
  //         );
  //       }
  //       return acc;
  //     }, []);
  //   }

  //   // Laptop view - pair all fields regardless of group
  //   return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
  //     if (index % 2 === 0) {
  //       const nextField = MEMBER_FIELDS[index + 1];
  //       acc.push(
  //         <div key={`row-${index}`} className="mn-flex row between">
  //           <MNKeyValuePair
  //             className="custom-item mn-flex"
  //             keyText={field.keyText}
  //             value={formatValue(memberDetails[field.field])}
  //             useCustomStyle={true}
  //           />
  //           {nextField && (
  //             <MNKeyValuePair
  //               className="custom-item mn-flex"
  //               keyText={nextField.keyText}
  //               value={formatValue(memberDetails[nextField.field])}
  //               useCustomStyle={true}
  //             />
  //           )}
  //         </div>
  //       );
  //     }
  //     return acc;
  //   }, []);
  // };

  // const renderCardFields = () => {
  //   if (!memberDetails) {
  //     return (
  //       <IonLabel className="mn-text">No member details available</IonLabel>
  //     );
  //   }

  //   const formatValue = (value: string | number | null | undefined): string => {
  //     if (value === null || value === undefined) return "";
  //     return String(value);
  //   };

  //   if (isMobile) {
  //     return CARD_FIELDS.map((field, index) => (
  //       <MNKeyValuePair
  //         key={index}
  //         className="row-item mn-flex"
  //         keyText={field.keyText}
  //         value={formatValue(memberDetails[field.field])}
  //         useCustomStyle={true}
  //       />
  //     ));
  //   }

  //   return CARD_FIELDS.reduce((acc: JSX.Element[], field, index) => {
  //     if (index % 2 === 0) {
  //       const nextField = CARD_FIELDS[index + 1];
  //       acc.push(
  //         <div key={`row-${index}`} className="mn-flex row between">
  //           <MNKeyValuePair
  //             className="custom-item mn-flex"
  //             keyText={field.keyText}
  //             value={formatValue(memberDetails[field.field])}
  //             useCustomStyle={true}
  //           />
  //           {nextField && (
  //             <MNKeyValuePair
  //               className="custom-item mn-flex"
  //               keyText={nextField.keyText}
  //               value={formatValue(memberDetails[nextField.field])}
  //               useCustomStyle={true}
  //             />
  //           )}
  //         </div>
  //       );
  //     }
  //     return acc;
  //   }, []);
  // };

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
    setDisplayCurrentStep(displayCurrentStep + 1);
  };

  useEffect(() => {
    console.log("confirmDetailsInfo--", confirmDetailsInfo);
  }, [confirmDetailsInfo]);

  return (
    <div
      className={`confirm-loa-details-container mn-flex column gap-32 ${breakpoint}`}
    >
      <div className="confirm-details-form-title-desc dark">
        <IonLabel className="confirm-details-form-title mn-font-lg bold">
          {" "}
          Confirm Member Information{" "}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please make sure that all information are correct{" "}
        </IonLabel>
      </div>
      {confirmDetailsInfo && (
        <div className="mn-flex column gap-16">
          { !isDependentAccount && (
            <div className="requestor">
              <div className="requestor-title"> Requestor </div>
              <div className="mn-flex column requestor-content">
                <IonLabel className="mn-text">
                  {"Principal"}
                </IonLabel>
                <IonLabel className="mn-text no-weight requestor-name">
                  {confirmDetailsInfo.requestor.accountType === "Dependent"
                    ? confirmDetailsInfo.cardInformation.principalAccount
                    : confirmDetailsInfo.requestor.name}
                </IonLabel>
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
          fill="outline"
          size="medium"
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          onClick={() => {
            isDependentAccount
              ? goTo(ROUTES_URL.home.index)
              : setCurrentStep(currentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ConfirmDetails;

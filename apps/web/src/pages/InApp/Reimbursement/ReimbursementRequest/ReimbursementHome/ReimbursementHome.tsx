import "./ReimbursementHome.scss";
import { FC, useEffect, useState } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useQuery } from "@tanstack/react-query";
import { getMembers } from "services/payors";
import { useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";
import { useAuthStore } from "stores/global/auth";
import { formatToTitleCase } from "utils/lib/common";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { isPlanSuspended } from "utils/lib/planUtils";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

interface ReimbursementHomeProps {
  updateSwiperHeight?: () => void;
}

const ReimbursementHome: FC<ReimbursementHomeProps> = ({
  updateSwiperHeight,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { authUser, setAccountCode } = useAuthStore();
  const { isOona } = useSubdomainStore();
  const breakpoint = useBreakpoint();
  const {
    // reimbursementRequestor,
    setReimbursementRequestor,
    setSelectedExternalId,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
    reimbursementTotalSteps,
    setReimbursementTotalSteps,
  } = useReimbursementRequestInfoStore();

  const isMobile = breakpoint !== "laptop";

  const { 
    isError,
    error,
    data: principalDependentList,
  } = useQuery({
    queryKey: ["LIST_PRINCIPAL_DEPENDENT"],
    queryFn: async () => {
      const id = authUser?.profile?.id;
      const resp = await getMembers({
        externalId: id || "",
      });
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useMNDisplayError({
    isError,
    error,
  });

  useEffect(() => {
    if (Array.isArray(principalDependentList) && principalDependentList[0]) {
      setAccountCode(principalDependentList[0].accountCode);
    }
  }, [principalDependentList]);

  const handleNext = () => {
    if (selectedIndex !== null) {
      setReimbursementCurrentStep(1);
      setReimbursementTotalSteps(5);
    }
  };

  useEffect(() => {
    if (principalDependentList) {
      setTimeout(() => {
        updateSwiperHeight?.();
      }, 300);
    }
  }, [
    principalDependentList,
    updateSwiperHeight,
    reimbursementCurrentStep,
    reimbursementTotalSteps,
  ]);

  return (
    <div
      className={`mm-reimbursement-home mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-title mn-font-lg bold">
          Reimbursement Request
        </IonLabel>
        <IonLabel className="mn-text description">
          Who is this reimbursement request for?
        </IonLabel>
      </div>
      <div className="mn-flex gap-16 column">
        {Array.isArray(principalDependentList) &&
          principalDependentList?.map((person, index) => {
            if (isPlanSuspended(person.policyStatus) || person.isExpired)
              return <></>;
            return (
              <MNButton
                key={index}
                className={`mm-reimbursement-home-button ${
                  selectedIndex === index ? "selected" : ""
                }`}
                fill="outline"
                onClick={() => {
                  setSelectedIndex(index);
                  setReimbursementRequestor(person);
                  setSelectedExternalId(person.externalId);
                  setAccountCode(person.accountCode);
                }}
              >
                <div className="mn-flex column gap-4 button-content-wrapper align-left">
                  <IonLabel className="mn-text no-weight-16 bold">
                    {formatToTitleCase(person.name)}
                  </IonLabel>
                  {isOona ? (
                    <>
                      <IonLabel className="Medium mn-key-text-no-weight">
                        {person?.plan?.description}
                      </IonLabel>
                      <IonLabel className="medium mn-key-text-no-weight">
                        {person?.plan?.addOn ? person.plan.addOn : "No Add-ons"}
                      </IonLabel>
                      <IonLabel className="medium mn-key-text-no-weight">
                        {person.accountType}
                      </IonLabel>
                    </>
                  ) : (
                    <>
                      <IonLabel className="mn-text no-weight-16 medium">
                        {person.plan?.description}
                      </IonLabel>
                      <IonLabel className="medium mn-key-text-no-weight">
                        {person.accountType}
                      </IonLabel>
                    </>
                  )}
                </div>
              </MNButton>
            );
          })}
      </div>
      <MNButton
        className={!isMobile ? "desktop-continue-button" : ""}
        disabled={selectedIndex === null}
        onClick={() => {
          handleNext();
        }}
      >
        Continue
      </MNButton>
    </div>
  );
};

export default ReimbursementHome;

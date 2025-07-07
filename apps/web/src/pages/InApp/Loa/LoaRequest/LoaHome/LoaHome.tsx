import "./LoaHome.scss";
import "../../loacsslibrary.scss";
import { FC, useEffect, useState } from "react";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useAuthStore } from "stores/global/auth";
import { getMembers } from "services/payors";
import { useQuery } from "@tanstack/react-query";
import { formatToTitleCase } from "utils/lib/common";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { isPlanUnderWindowPeriod } from "utils/lib/planUtils";
import { useListPrincipalDependentStore } from "stores/global/listPrincipalDependent";

interface LoaHomeProps {
  updateSwiperHeight?: () => void;
}

const LoaHome: FC<LoaHomeProps> = ({ updateSwiperHeight }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { authUser, setAccountCode } = useAuthStore();
  const { isOona } = useSubdomainStore();
  const breakpoint = useBreakpoint();
  const { setLoaRequestor, setSelectedExternalId, setLoaCurrentStep } =
    useLoaRequestInfoStore();
  const { setListPrincipalDependent } = useListPrincipalDependentStore();

  const { data: memberAccountDetails } = useQuery({
    queryKey: ["LIST_PRINCIPAL_DEPENDENT"],
    queryFn: async () => {
      const id = authUser?.profile?.id;
      const resp = await getMembers({
        externalId: id || "",
      });
      // TODO: Remove "setListPrincipalDependent" once the get-digital-ids are integrated.
      // ? This is a temporary solution to prevent conflict with the implementation of multiple policy
      setListPrincipalDependent([...resp]);
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });
  useEffect(() => {
    if (Array.isArray(memberAccountDetails) && memberAccountDetails[0]) {
      setAccountCode(memberAccountDetails[0].accountCode);
    }
  }, [memberAccountDetails]);

  useEffect(() => {
    if (memberAccountDetails) {
      setTimeout(() => {
        updateSwiperHeight?.();
      }, 300);
    }
  }, [memberAccountDetails, updateSwiperHeight]);

  const handleNext = () => {
    if (selectedIndex !== null) {
      setLoaCurrentStep(1);
    }
  };

  const isMobile = breakpoint !== "laptop";

  console.log(memberAccountDetails, "memberaccountDetials");

  return (
    <div className={`mm-loa-home mn-flex column gap-24 ${breakpoint}`}>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-title mn-font-lg bold">
          Request LOA
        </IonLabel>
        <IonLabel className="mn-text description">
          Who is this LOA request for?
        </IonLabel>
      </div>

      <div className="mn-flex gap-16 column">
        {Array.isArray(memberAccountDetails) &&
          memberAccountDetails?.map((person, index) => {
            if (isPlanUnderWindowPeriod(person.plan)) return <></>;
            return (
              <MNButton
                key={index}
                className={`mm-loa-home-button ${
                  selectedIndex === index ? "selected" : ""
                }`}
                fill="outline"
                onClick={() => {
                  setSelectedIndex(index);
                  setLoaRequestor(person);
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
                        {person.plan?.description}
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
        disabled={selectedIndex === null}
        onClick={() => {
          handleNext();
        }}
        className={!isMobile ? "desktop-continue-button" : ""}
      >
        Continue
      </MNButton>
    </div>
  );
};

export default LoaHome;

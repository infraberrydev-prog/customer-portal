import "./LoaHome.scss";
import "../../loacsslibrary.scss";
import { FC, useEffect, useState } from "react";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useAuthStore } from "stores/global/auth";
import { getMembers } from "services/payors";
import { useQuery } from "@tanstack/react-query";

interface LoaHomeProps {
  updateSwiperHeight?: () => void;
}

const LoaHome: FC<LoaHomeProps> = ({ updateSwiperHeight }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { 
    setCurrentStep, 
    setTotalSteps,
    setDisplayCurrentStep,
    setDisplayTotalSteps,
  } = useMNProgressStepperStore();
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { 
    // loaRequestor, 
    setLoaRequestor,
    setSelectedExternalId,
  } = useLoaRequestInfoStore();

  const { data: memberAccountDetails } = useQuery({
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

  useEffect(() => {
    if (memberAccountDetails) {
      setTimeout(() => {
        updateSwiperHeight?.();
      }, 300);
    }
  }, [memberAccountDetails, updateSwiperHeight]);

  const handleNext = () => {
    if (selectedIndex !== null) {
      setCurrentStep(1);
      setTotalSteps(4);
      setDisplayCurrentStep(-1);
      setDisplayTotalSteps(3);
    }
  };

  // useEffect(() => {
  //   console.log(loaRequestor, "--testselected");
  // }, [loaRequestor, setLoaRequestor]);

  const isMobile = breakpoint !== "laptop";

  return (
    <div className={`mm-loa-home mn-flex column gap-24 ${breakpoint}`}>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-title mn-font-lg bold">
          Request LOA
        </IonLabel>
        <IonLabel className="mn-text description">
          Who is this LOA Consultation request for?
        </IonLabel>
      </div>

      <div className="mn-flex gap-8 column">
        {Array.isArray(memberAccountDetails) &&
          memberAccountDetails?.map((person, index) => (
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
              }}
            >
              <div className="mn-flex column gap-4 button-content-wrapper align-left">
                <IonLabel className="mn-text no-weight-16 bold">
                  {person.name}
                </IonLabel>
                <div className="mn-flex row between w-full">
                  <IonLabel className="medium mn-key-text-no-weight">
                    {person.accountType}
                  </IonLabel>
                  <IonLabel className="mn-text no-weight-16 bold">
                    {person.planType}
                  </IonLabel>
                </div>
              </div>
            </MNButton>
          ))}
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

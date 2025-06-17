import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./LoaHome.scss";
import "../../loacsslibrary.scss";
import { useEffect, useState } from "react";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useBreakpoint, getApiErrorMsg } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { Person } from "../dummy";
import { useAuthStore } from "stores/global/auth";
import { getPayorInfo } from "services/payors";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { queryClient } from "routes/RouterQuery";

const LoaHome = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { setCurrentStep, setTotalSteps } = useMNProgressStepperStore();
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { requestorInfo, setRequestorInfo, setLoaRequestConfirmDetails } = useLoaRequestInfoStore();

  const handleGetPayorInfo = async () => {
    try {
      if (authUser?.profile?.id) {
        const response = await getPayorInfo({
          externalId: authUser.profile.id,
        });
        if (response && response.success) {
          queryClient.invalidateQueries({
            queryKey: ["GET_PAYOR_PROFILE_DETAILS"],
          });
          console.log("payor info: ", response);
          setLoaRequestConfirmDetails(response.data);
        }
      }
    } catch (error) {
      console.log("Error Confirm Data -- ", error);
      const errorMsg = getApiErrorMsg(error as AxiosError);
      showToast("error", {
        message: errorMsg.toString(),
      });
    }
  };

  const handleNext = () => {
    if (selectedIndex !== null) {
      handleGetPayorInfo();
      setRequestorInfo(Person[selectedIndex]);
      setCurrentStep(1);
      setTotalSteps(4);
    }
  };

  

  useEffect(() => {
    console.log(requestorInfo, "--aas");
  }, [requestorInfo]);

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
        {Person.map((person, index) => (
          <MNButton
            key={index}
            className={`mm-loa-home-button ${
              selectedIndex === index ? "selected" : ""
            }`}
            fill="outline"
            onClick={() => setSelectedIndex(index)}
          >
            <div className="mn-flex column gap-4 button-content-wrapper align-left">
              <IonLabel className="mn-text no-weight-16 bold">
                {person.name}
              </IonLabel>
              <div className="mn-flex row between w-full">
                <IonLabel className="medium mn-key-text-no-weight">
                  {person.type}
                </IonLabel>
                <IonLabel className="mn-text no-weight-16 bold">
                  {person.plan}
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

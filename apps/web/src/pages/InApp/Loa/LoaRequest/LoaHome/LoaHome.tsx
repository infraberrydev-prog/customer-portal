import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./LoaHome.scss";
import "../../loacsslibrary.scss";
import { FC, useEffect, useState } from "react";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useBreakpoint, getApiErrorMsg } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import { useAuthStore } from "stores/global/auth";
import { getMembers } from "services/payors";
import { useQuery } from "@tanstack/react-query";
import { getPayorInfo } from "services/payors";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { queryClient } from "routes/RouterQuery";

interface LoaHomeProps {
  updateSwiperHeight?: () => void;
}

const LoaHome: FC<LoaHomeProps> = ({ updateSwiperHeight }) => {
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
      // setRequestorInfo(Person[selectedIndex]);
      setCurrentStep(1);
      setTotalSteps(4);
    }
  };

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

  useEffect(() => {
    console.log(requestorInfo, "--testselected");
  }, [requestorInfo, setRequestorInfo]);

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
                setRequestorInfo(person);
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

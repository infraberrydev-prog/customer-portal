import "./ReimbursementHome.scss";
import { FC, useEffect, useState } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useQuery } from "@tanstack/react-query";
import { getMembers } from "services/payors";
import {
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import { useAuthStore } from "stores/global/auth";
import { getPayorInfo } from "services/payors";
import { getApiErrorMsg } from "utils/global";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { queryClient } from "routes/RouterQuery";

// export const Person: ReimbursementRequestor[] = [
//   {
//     id: 1,
//     name: "Juan S. Dela Cruz Jr.",
//     type: "Principal Account",
//     plan: "Gold Dollar",
//   },
//   {
//     id: 2,
//     name: "Maria C. Garcia",
//     type: "Dependent",
//     plan: "Silver Peso",
//   },
//   {
//     id: 3,
//     name: "Antonio R. Santos",
//     type: "Dependent (Minor)",
//     plan: "Platinum Dollar",
//   },
// ];

interface ReimbursementHomeProps {
  updateSwiperHeight?: () => void;
}

const ReimbursementHome: FC<ReimbursementHomeProps> = ({
  updateSwiperHeight,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { setCurrentStep, setTotalSteps } = useMNProgressStepperStore();
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { 
    setReimbursementRequestor, 
    setReimbursementConfirmDetailsInfo 
  } = useReimbursementRequestInfoStore();

  const isMobile = breakpoint !== "laptop";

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
          setReimbursementConfirmDetailsInfo(response.data);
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
      setCurrentStep(1);
      setTotalSteps(5);
    }
  };

  useEffect(() => {
    if (memberAccountDetails) {
      setTimeout(() => {
        updateSwiperHeight?.();
      }, 300);
    }
  }, [memberAccountDetails, updateSwiperHeight]);

  return (
    <div
      className={`mm-reimbursement-home mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-name mn-font-lg bold">
          Reimbursement Request
        </IonLabel>
        <IonLabel className="mn-text type">
          Who is this reimbursement request for?
        </IonLabel>
      </div>

      {/* <div className="mn-flex gap-16 column">
        {Person.map((person, index) => (
          <MNButton
            key={index}
            className={`mm-reimbursement-home-button ${
              selectedIndex === index ? "selected" : ""
            }`}
            fill="outline"
            onClick={() => {
              setSelectedIndex(index);
            }}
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
      </div> */}
      <div className="mn-flex gap-16 column">
        {Array.isArray(memberAccountDetails) &&
          memberAccountDetails?.map((person, index) => (
            <MNButton
              key={index}
              className={`mm-reimbursement-home-button ${
                selectedIndex === index ? "selected" : ""
              }`}
              fill="outline"
              onClick={() => {
                setSelectedIndex(index);
                setReimbursementRequestor(person);
                handleGetPayorInfo();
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

import "./ReimbursementHome.scss";
import { FC, useEffect, useState } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "stores/global/auth";
import { getMembers } from "services/payors";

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
  const breakpoint = useBreakpoint();
  const { reimbursementRequestor, setReimbursementRequestor } =
    useReimbursementRequestInfoStore();
  const { authUser } = useAuthStore();

  const isMobile = breakpoint !== "laptop";

  const handleNext = () => {
    if (selectedIndex !== null) {
      // setReimbursementRequestor(Person[selectedIndex]);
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

  // console.log(memberAccountDetails, "data");

  useEffect(() => {
    console.log(reimbursementRequestor, "--testselected");
  }, [reimbursementRequestor, setReimbursementRequestor]);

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

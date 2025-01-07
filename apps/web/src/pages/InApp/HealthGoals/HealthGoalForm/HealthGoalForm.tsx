import "./HealthGoalForm.scss";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormTextArea,
  MNFormTextAreaProps,
} from "components/forms/MNFormTextArea/MNFormTextArea";
import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { useEffect, useMemo, useState } from "react";
import { isEmpty } from "lodash";
import { useLocation } from "react-router-dom";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import MNBackButton from "components/MNBackButton/MNBackButton";

interface iHealthGoalForm {
  goalType: string;
  healthGoal: string;
}

const HealthGoalForm = () => {
  const location = useLocation();
  const [isEdit, setIsEdit] = useState(false);
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iHealthGoalForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch, setValue } = useFormMethods;

  const goalTypeField: MNFormInputProps = {
    label: "Health Goal Type",
    name: "goalType",
    type: "text",
    placeholder: "Enter Health Goal Type",
    rules: {
      required: "This field is required.",
    },
  };

  const healthGoalField: MNFormTextAreaProps = {
    label: "Health Goal",
    name: "healthGoal",
    placeholder: "Enter Health Goal",
    rules: {
      required: "This field is required.",
    },
  };

  const onSubmit: SubmitHandler<iHealthGoalForm> = (data) => {
    console.log("data -- ", data);
    showToast("success", { message: "Health Goal successfully submitted" });
  };

  const goalTypeWatch = watch("goalType");
  const healthGoalWatch = watch("healthGoal");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(goalTypeWatch) || isEmpty(healthGoalWatch);

    return fieldsEmpty;
  }, [goalTypeWatch, healthGoalWatch]);

  useEffect(() => {
    const checkEdit = location.pathname.indexOf("/health-goals/view") >= 0;
    if (checkEdit) {
      setValue(
        "healthGoal",
        "Improve muscle mass by weight training for 1 month"
      );
      setValue("goalType", "Physical fitness");
    }
    setIsEdit(checkEdit);
  }, [location]);
  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`health-goals-add-page ${breakpoint}`}>
          <div className="hg-add-breadcrum">
            <MNBackButton label="Back to Health Goals" />
          </div>
          <div className="hg-add-header">
            <div className="hg-add-title-description">
              <IonLabel className="hg-add-title-page">
                {isEdit ? "Edit" : "Add"} Health Goal
              </IonLabel>
              <IonLabel className="hg-add-description-page">
                Enter your health goal details below.
              </IonLabel>
            </div>
            {isEdit && (
              <div className="hg-other-actions">
                <MNButton
                  className="hg-delete-btn"
                  onClick={() => {}}
                  color="danger"
                >
                  Delete Health Goal
                </MNButton>
              </div>
            )}
          </div>
          <div className="hg-add-form">
            <div className="hg-add-form-title">Health Goal</div>
            <FormProvider {...useFormMethods}>
              <div className="mn-flex item-center gap-16">
                <MNFormTextArea
                  className="hg-add-textarea"
                  {...healthGoalField}
                  rows={5}
                  counter={true}
                  maxlength={200}
                />
              </div>
              <div className="mn-flex item-center gap-16">
                <MNFormInput className="hg-add-inputs" {...goalTypeField} />
              </div>
            </FormProvider>
            <div className="health-goal-actions">
              <MNButton
                className="hg-add-save-btn"
                onClick={handleSubmit(onSubmit)}
                disabled={hasEmptyFields}
              >
                Submit
              </MNButton>
            </div>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthGoalForm;

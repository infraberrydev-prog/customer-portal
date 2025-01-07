import "./HealthConfigForm.scss";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { MNButton } from "components/MNButton/MNButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import { useMemo } from "react";
import { isEmpty } from "lodash";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useMNDialogStore } from "components/MNDialog/store";
import HealthConfigSetupDialog from "./HealthConfigSetupDialog/HealthConfigSetupDialog";

interface iHealthConfigForm {
  jobLevel: string;
  budget: string;
  frequency: string;
}
const FREQUENCY_CONFIG: {
  [id: string]: {
    id: string;
    name: string;
  };
} = {
  monthly: {
    id: "monthly",
    name: "Montly",
  },
  yearly: {
    id: "yearly",
    name: "Yearly",
  },
};

const HealthConfigForm = () => {
  const { showDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const useFormMethods = useForm<iHealthConfigForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch } = useFormMethods;

  const jobLevelField: MNFormInputProps = {
    label: "Job Level",
    name: "jobLevel",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Add Job Level",
    rules: {
      required: "This field is required.",
    },
  };
  const budgetField: MNFormInputProps = {
    label: "Health Budget per Employee",
    name: "budget",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Health Budget per Employee",
    rules: {
      required: "This field is required.",
    },
  };

  const frequencyField: MNFormSelectInputProps = {
    label: "Frequeny",
    name: "frequency",
    type: "text",
    placeholder: "Select frequeny",
    showRequiredMarker: true,
    selectOptions: Object.entries(FREQUENCY_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Please select a frequency",
    },
  };
  const onSubmit: SubmitHandler<iHealthConfigForm> = (data) => {
    console.log("data -- ", data);

    showDialog({
      dialogComponent: <HealthConfigSetupDialog />,
      hideCloseBtn: true,
    });
    
  };

  const budgetWatch = watch("budget");
  const jobLevelWatch = watch("jobLevel");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(budgetWatch) || isEmpty(jobLevelWatch);

    return fieldsEmpty;
  }, [budgetWatch, jobLevelWatch]);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`health-config-setup-page ${breakpoint}`}>
          <div className="health-config-setup-breadcrum">
            <MNBackButton label="Back to Health Configuration" />
          </div>
          <div className="health-config-setup-form">
            <div className="health-config-setup-form-title">
              Set-up Health Configuration
            </div>
            <FormProvider {...useFormMethods}>
              <div className="mn-flex item-center gap-16">
                <MNFormInput
                  className="health-config-setup-inputs"
                  {...jobLevelField}
                />
              </div>
              <div className="mn-group-input mn-flex item-center gap-16">
                <MNFormSelectInput
                  className="user-info-inputs"
                  {...frequencyField}
                />
                <MNFormInput
                  className="health-config-setup-inputs"
                  {...budgetField}
                />
              </div>
            </FormProvider>
            <div className="health-goal-actions">
              <MNButton
                className="health-config-setup-save-btn"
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

export default HealthConfigForm;

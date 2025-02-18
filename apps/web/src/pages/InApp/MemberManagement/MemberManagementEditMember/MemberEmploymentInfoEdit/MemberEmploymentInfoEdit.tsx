import { FormProvider, useForm } from "react-hook-form";
import "./MemberEmploymentInfoEdit.scss";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";

interface iEmployeeInfoForm {
  employeeNumber: string;
  position: string;
  hireDate: string;
  workEmailAddress: string;
  workContactNumber: string;
  tinNumber: string;
  grossMonthlySalary: string;
}

const MemberEmploymentInfoView = () => {
  const useFormMethods = useForm<iEmployeeInfoForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const employeeNumberField: MNFormInputProps = {
    label: "Employee Number",
    name: "employeeNumber",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Employee Number",
    rules: {
      required: "This field is required.",
    },
  };

  const positionField: MNFormInputProps = {
    label: "Position",
    name: "position",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Position",
    rules: {
      required: "This field is required.",
    },
  };

  const hireDateField: MNFormDateInputProps = {
    label: "Hire Date",
    name: "hireDate",
    title: "Hire Date",
    presentation: "date",
    rules: {
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };

  const workEmailField: MNFormInputProps = {
    label: "Work Email Address",
    name: "workEmailAddress",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Work Email Address",
    rules: {
      required: "This field is required.",
    },
  };

  const workContactNumberField: MNFormInputProps = {
    label: "Work Contact Number",
    name: "workContactNumber",
    type: "text",
    showRequiredMarker: true,
    placeholder: "+63 XXX XXX XXXX",
    rules: {
      required: "This field is required.",
    },
  };

  const tinNumberField: MNFormInputProps = {
    label: "TIN",
    name: "tinNumber",
    type: "text",
    showRequiredMarker: true,
    placeholder: "000 - 000 - 000 - 000",
    rules: {
      required: "This field is required.",
    },
  };

  const grossMonthlySalaryField: MNFormInputProps = {
    label: "Gross Monthly Salary",
    name: "grossMonthlySalary",
    type: "text",
    showRequiredMarker: true,
    placeholder: "₱0.00",
    rules: {
      required: "This field is required.",
    },
  };

  return (
    <FormProvider {...useFormMethods}>
      <div className="mm-view-details">
        <div className="mm-view-detals-header">
          <div className="member-view-subtitle">Employment Information</div>
        </div>

        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <div className="mn-flex">
              <MNFormInput
                className="mi-employee-number-inputs"
                {...employeeNumberField}
              />
            </div>
          </div>
          <div className="mm-view-details-content cols-4">
            <div className="mn-flex">
              <MNFormInput className="mi-position-inputs" {...positionField} />
            </div>
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormDateInput {...hireDateField} isFormComponent />
          </div>
          <div className="mm-view-details-content cols-4" />
        </div>
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-work-email-inputs" {...workEmailField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput
              className="mi-work-contact-number-inputs"
              {...workContactNumberField}
            />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-tin-number-inputs" {...tinNumberField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput
              className="mi-gross-monthly-salary-inputs"
              {...grossMonthlySalaryField}
            />
          </div>
        </div>
      </div>
    </FormProvider>
  );
};

export default MemberEmploymentInfoView;

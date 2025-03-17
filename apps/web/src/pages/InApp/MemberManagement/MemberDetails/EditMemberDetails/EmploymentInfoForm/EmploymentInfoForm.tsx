import "./EmploymentInfoForm.scss";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";
import { DEFAULT_MAX, DEFAULT_MIN_MAX } from "utils/lib/validations";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import { validateUserEmailExists } from "services/auth";
import { useMemberManagementStore } from "../../../store";
import { useFormContext } from "react-hook-form";
import { shallow } from "zustand/shallow";
import { useEffect } from "react";

export interface iEmployeeInfoForm {
  employeeNumber: string;
  position: string;
  hireDate: string;
  workEmailAddress: string;
  workMobileNumber?: string;
  tinNumber: string;
  grossMonthlySalary: string;
}

const EmploymentInfoForm = () => {
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );
  const { resetField } = useFormContext<iEmployeeInfoForm>();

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
    type: "email",
    placeholder: "email@domain.com",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    onKeyDown: (event: React.KeyboardEvent) => {
      const charCode = event.key;
      if (
        charCode === "Backspace" ||
        charCode === "Delete" ||
        charCode === "ArrowLeft" ||
        charCode === "ArrowRight" ||
        charCode === "Tab"
      ) {
        return;
      }

      if (event.key === " ") {
        event.preventDefault();
      }
    },
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      pattern: emailValidation(),
      validate: async (value: string) => {
        if (emailValidateChars(value) === true) {
          try {
            const respEmailValidate = await validateUserEmailExists({
              email: value,
            });
            if (respEmailValidate.isExists) {
              return "Email address is already taken";
            }
          } catch (error) {
            // silent error - api returns not found
            console.log(error);
          }
        } else {
          return emailValidateChars(value);
        }
      },
    },
  };

  const workMobileNumberField: MNFormInputProps = {
    label: "Work Mobile Number",
    name: "workMobileNumber",
    showOptionalMarker: true,
    type: "tel",
    rules: {
      required: "This field is required",
      minLength: {
        value: 10,
        message: "Invalid mobile number",
      },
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

  useEffect(() => {
    resetField("employeeNumber", {
      defaultValue: memberDetails?.employeeNumber,
    });
    resetField("position", {
      defaultValue: memberDetails?.position,
    });

    resetField("hireDate", {
      defaultValue: memberDetails?.hireDate,
    });
    resetField("workEmailAddress", {
      defaultValue: memberDetails?.workEmailAddress,
    });

    resetField("workMobileNumber", {
      defaultValue: memberDetails?.workMobileNumber,
    });
    resetField("tinNumber", {
      defaultValue: memberDetails?.tinNumber,
    });
    resetField("grossMonthlySalary", {
      defaultValue: memberDetails?.grossMonthlySalary,
    });
  }, []);

  return (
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
          <div className="mn-flex">
            <MNFormDateInput {...hireDateField} isFormComponent />
          </div>
        </div>
        <div className="mm-view-details-content cols-4" />
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput className="mi-work-email-inputs" {...workEmailField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-work-contact-number-inputs"
              {...workMobileNumberField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput className="mi-tin-number-inputs" {...tinNumberField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-gross-monthly-salary-inputs"
              {...grossMonthlySalaryField}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoForm;

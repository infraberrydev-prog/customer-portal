import "./EmploymentInfoForm.scss";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_NUMBER_ONLY,
} from "utils/lib/validations";
import { emailValidation, salaryValidation } from "utils/lib/common";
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
      pattern: {
        value: /^[A-Za-z0-9,-.]{1,80}$/,
        message: "Invalid employee number",
      },
    },
  };

  const positionField: MNFormInputProps = {
    label: "Position",
    name: "position",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Position",
    maxlength: 80,
    rules: {
      required: "This field is required.",
      pattern: {
        value: /^[a-zA-Z0-9 ,.-]*$/,
        message: "Invalid position",
      },
      // maxLength: {   // testing
      //   value: 80,
      //   message: "Position cannot exceed 80 characters.",
      // },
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
    },
  };

  const workMobileNumberField: MNFormInputProps = {
    label: "Work Mobile Number",
    name: "workMobileNumber",
    showOptionalMarker: true,
    type: "tel",
    rules: {
      minLength: {
        value: 10,
        message: "Invalid mobile number",
      },
    },
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  const tinNumberField: MNFormInputProps = {
    label: "TIN",
    name: "tinNumber",
    type: "text",
    showRequiredMarker: true,
    placeholder: "000-000-000-000",
    rules: {
      required: "This field is required.",
      pattern: {
        value: DEFAULT_NUMBER_ONLY,
        message: "Invalid TIN number.",
      },
    },
  };

  const grossMonthlySalaryField: MNFormInputProps = {
    label: "Gross Monthly Salary",
    name: "grossMonthlySalary",
    type: "text",
    maxlength: 18,
    showRequiredMarker: true,
    placeholder: "0.00",
    rules: {
      required: "This field is required.",
      pattern: salaryValidation(),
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
    //console.log("tin: ", tinNumber);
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

      <div className="mn-flex column gap-8">
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...employeeNumberField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...positionField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormDateInput {...hireDateField} isFormComponent />
          </div>
          <div className="mm-view-details-content cols-4" />
        </div>
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...workEmailField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput
              className="mi-work-contact-number-inputs"
              {...workMobileNumberField}
            />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput
              className="mi-inputs"
              {...tinNumberField}
              mask={{
                mask: [
                  ...Array(3).fill(/\d/),
                  "-",
                  ...Array(3).fill(/\d/),
                  "-",
                  ...Array(3).fill(/\d/),
                  "-",
                  ...Array(3).fill(/\d/),
                ],
              }}
            />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput
              className="mi-inputs"
              {...grossMonthlySalaryField}
              prefix="₱"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmploymentInfoForm;

import { IonLabel } from "@ionic/react";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../../../components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "../../../../components/forms/MNFormSelectInput/MNFormSelectInput";
import "./SignUpForm.scss";
import {
  emailValidateChars,
  emailValidation,
} from "../../../../utils/lib/common";
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
} from "../../../../components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { iSignUpForm } from "./SignUpForm";
import { useFormContext } from "react-hook-form";
import { useLocationStore } from "../../../../stores/global/location";
import { shallow } from "zustand/shallow";
import { useEffect, useMemo } from "react";
import useLocationProvider from "../../../../providers/useLocationProvider";
import { isEmpty } from "lodash";
// import { Province } from "../../../../types/User/location";
// import { iStaticOptions } from "../../../../types/Global/constants";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_NUMBER_ONLY,
} from "../../../../utils/lib/validations";
import { validateUserEmailExists } from "../../../../services/auth";

// TODO: MAJOR LOCATION API - integration alignment
const ContactInformation = () => {
  const { watch, resetField } = useFormContext<iSignUpForm>();

  useLocationProvider();
  const [provinces] = useLocationStore((store) => [store.provinces], shallow);

  const watchProvinceField = watch("province");

  const streetAddressField: MNFormInputProps = {
    label: "Street Address",
    name: "streetAddress",
    type: "text",
    placeholder: "Street Address",
    maxlength: 255,
    rules: {
      required: "This field is required.",
      pattern: {
        value: /^(?!\s*$)(?!.*\s{2,})[A-Za-z0-9 ,.&#']+$/,
        message: "Invalid street address",
      },
    },
    showRequiredMarker: true,
  };

  const provinceField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Province",
      name: "province",
      placeholder: "Province",
      showRequiredMarker: true,
      hideArrows: true,
      rules: {
        required: "This field is required.",
      },
      // selectOptions: (provinces || []).map((value) => {
      //   return {
      //     value: value.provinceCode,
      //     key: value.provinceCode,
      //     label: value.provinceName,
      //   };
      // }),
      selectOptions: [],
      onSearch: async (query: string) => {
        console.log(query);
        // Simulate an API call
        return [];
        // return new Promise((resolve) =>
        //   setTimeout(() => {
        //     const results = (provinces || [])
        //       .map((value) => {
        //         return {
        //           value: value.provinceCode,
        //           key: value.provinceCode,
        //           label: value.provinceName,
        //         };
        //       })
        //       .filter((item) =>
        //         item.label.toLowerCase().includes(query.toLowerCase())
        //       );
        //     resolve(results);
        //   }, 500)
        // );
      },
    };
  }, [provinces]);

  const selectedFilteredProvince = useMemo(() => {
    // if (typeof watchProvinceField === "object") {
    //   const selectedProvince = watchProvinceField as iStaticOptions;
    //   return find(provinces, (value: Province) => {
    //     return value.provinceCode === selectedProvince.value;
    //   });
    // } else {
    //   return null;
    // }
  }, [watchProvinceField]);

  useEffect(() => {
    resetField("municipalityCity");
  }, [selectedFilteredProvince]);

  const municipalityCityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Municipality / City",
      name: "municipalityCity",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled: isEmpty(selectedFilteredProvince),
      // selectOptions: (selectedFilteredProvince?.cityMunicipal || []).map(
      //   (value) => {
      //     return {
      //       value: value.cityMunicipalCode,
      //       key: value.cityMunicipalCode,
      //       label: value.cityMunicipalName,
      //     };
      //   }
      // ),
      selectOptions: [],
      rules: {
        required: "This field is required.",
      },
    };
  }, [selectedFilteredProvince]);

  const zipCodeField: MNFormInputProps = {
    label: "ZIP Code",
    name: "zipCode",
    type: "text",
    placeholder: "Enter Zip code",
    maxlength: 4,
    rules: {
      pattern: {
        value: DEFAULT_NUMBER_ONLY,
        message: "Invalid ZIP code",
      },
    },
  };

  const emailField: MNFormInputProps = {
    label: "Email Address",
    name: "emailAddress",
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

  const contactNumberField: MNFormInputProps = {
    name: "contactNumber",
    label: "Contact Number",
    type: "tel",
    rules: {
      required: "This field is required",
      minLength: {
        value: 10,
        message: "Invalid contact number",
      },
    },
    showRequiredMarker: true,
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  return (
    <div className="fields-container">
      <IonLabel className="field-title">Contact Information</IonLabel>
      <div className="field-row">
        <MNFormInput {...streetAddressField} />
        <MNFormSearchAutoComplete {...provinceField} />
      </div>
      <div className="field-row">
        <MNFormSelectInput {...municipalityCityField} />
        <MNFormInput {...zipCodeField} onKeyDown={handleKeyDown} />
      </div>
      <div className="field-row">
        <MNFormInput {...emailField} />
        <MNFormInput {...contactNumberField} />
      </div>
    </div>
  );
};

export default ContactInformation;

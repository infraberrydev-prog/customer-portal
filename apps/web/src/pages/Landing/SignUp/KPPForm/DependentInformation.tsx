import { IonLabel, IonIcon } from "@ionic/react";
import { useCallback } from "react";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../../../components/forms/MNFormInput/MNFormInput";
import { trashOutline, addOutline } from "ionicons/icons";
import { MNButton } from "components/MNButton/MNButton";
import { useFieldArray, useFormContext } from "react-hook-form";
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
} from "../../../../components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useHospitalPackageStore } from "../../../../stores/global/provider";
import { shallow } from "zustand/shallow";

import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_PATTERN,
  getMaxLengthValidationMsg,
  getMinLengthValidationMsg,
  SUFFIX_EXTN_PATTERN,
} from "../../../../utils/lib/validations";
import { filter } from "lodash";
import { Provider } from "../../../../types/Global/provider";

const DependentInformation = () => {
  const { fields, append, remove } = useFieldArray({
    name: "dependents",
  });

  const { watch } = useFormContext();

  const [hospitalProviders, setSearchProvider, loadingProviders] =
    useHospitalPackageStore(
      (state) => [
        state.hospitalProviders,
        state.setSearchProvider,
        state.loadingProviders,
      ],
      shallow
    );
  const handleAddDependents = useCallback(() => {
    const newDependent = {
      firstName: "",
      lastName: "",
      middleName: "",
      extensionName: "",
      firstPackage: "",
      secondPackage: "",
    };

    append(newDependent);
  }, [append]);

  return (
    <div className="fields-container group fields-independent">
      <div className="field-row">
        <IonLabel className="field-title">
          Minor Dependents Declaration ({<span>Optional</span>})
        </IonLabel>
        <div className="act-btn-dependent">
          {" "}
          <button
            className="add-dependent-btn primary"
            onClick={handleAddDependents}
          >
            <IonIcon src={addOutline} />
            Add Dependent
          </button>
        </div>
      </div>
      <p>
        The beneficiary is considered a minor if under 21, and a parent or
        guardian must act as the signatory.
      </p>
      {fields.map((field, index) => {
        const firstNameField: MNFormInputProps = {
          label: "First Name",
          name: `dependents.${index}.firstName`,
          type: "text",
          placeholder: "Enter First Name",
          maxlength: DEFAULT_MAX,
          rules: {
            required: "This field is required.",
            ...DEFAULT_MIN_MAX,
            ...DEFAULT_PATTERN("first name"),
          },
          showRequiredMarker: true,
        };

        const lastNameField: MNFormInputProps = {
          label: "Last Name",
          name: `dependents.${index}.lastName`,
          type: "text",
          placeholder: "Enter Last Name",
          maxlength: DEFAULT_MAX,
          rules: {
            required: "This field is required.",
            ...DEFAULT_MIN_MAX,
            ...DEFAULT_PATTERN("last name"),
          },

          showRequiredMarker: true,
        };

        const middleNameField: MNFormInputProps = {
          label: "Middle Name",
          name: `dependents.${index}.middleName`,
          type: "text",
          placeholder: "Enter Middle Name",
          maxlength: DEFAULT_MAX,
          rules: {
            ...DEFAULT_MIN_MAX,
            ...DEFAULT_PATTERN("middle name"),
          },
        };

        const extensionNameField: MNFormInputProps = {
          label: "Extension / Suffix",
          name: `dependents.${index}.extensionName`,
          type: "text",
          placeholder: "Jr., Sr., I, II, III, etc. ",
          maxlength: 3,
          rules: {
            maxLength: {
              value: 3,
              message: getMaxLengthValidationMsg(3),
            },
            minLength: {
              value: 1,
              message: getMinLengthValidationMsg(1),
            },
            ...SUFFIX_EXTN_PATTERN("Extension / Suffix"),
          },
        };

        const watchDependentSecondPackage = watch(
          `dependents.${index}.secondPackage`
        );

        const filteredFirstProviders = watchDependentSecondPackage
          ? filter(
              hospitalProviders,
              (item: Provider) =>
                item.provider_code !== watchDependentSecondPackage.value
            )
          : hospitalProviders;

        const firstPackageField: MNFormSearchAutoCompleteProps = {
          label: "1st Choice of Konsulta Package Provider (KPP)",
          name: `dependents.${index}.firstPackage`,
          placeholder: "Search Provider Name or Location",
          hideArrows: true,
          queryLoading: loadingProviders,
          selectOptions: (filteredFirstProviders || []).map((item) => {
            return {
              value: item.provider_code,
              key: item.provider_code,
              label: item.provider_name,
            };
          }),
          rules: {
            required: "This field is required.",
          },
          showRequiredMarker: true,
          onSearch: async (query: string) => {
            setSearchProvider(query);
            // todo: recheck implementation - for enhancements
            return new Promise((resolve) => {
              const results = (filteredFirstProviders || [])
                .map((item) => {
                  return {
                    value: item.provider_code,
                    key: item.provider_code,
                    label: item.provider_name,
                  };
                })
                .filter((item) =>
                  item.label.toLowerCase().includes(query.toLowerCase())
                );
              resolve(results);
            });
          },
        };

        const watchDependentFirstPackage = watch(
          `dependents.${index}.firstPackage`
        );

        const filteredSecondProviders = watchDependentFirstPackage
          ? filter(
              hospitalProviders,
              (item: Provider) =>
                item.provider_code !== watchDependentFirstPackage.value
            )
          : hospitalProviders;

        const secondPackageField: MNFormSearchAutoCompleteProps = {
          label: "2nd Choice of Konsulta Package Provider (KPP)",
          name: `dependents.${index}.secondPackage`,
          placeholder: "Search Provider Name or Location",
          hideArrows: true,
          selectOptions: (filteredSecondProviders || []).map((item) => {
            return {
              value: item.provider_code,
              key: item.provider_code,
              label: item.provider_name,
            };
          }),
          onSearch: async (query: string) => {
            setSearchProvider(query);
            // todo: recheck implementation - for enhancements
            return new Promise((resolve) => {
              const results = (filteredSecondProviders || [])
                .map((item) => {
                  return {
                    value: item.provider_code,
                    key: item.provider_code,
                    label: item.provider_name,
                  };
                })
                .filter((item) =>
                  item.label.toLowerCase().includes(query.toLowerCase())
                );
              resolve(results);
            });
          },
        };

        return (
          <div className="fields-container" key={field.id}>
            <div className="field-header">
              <IonLabel className="field-title">Dependent {index + 1}</IonLabel>
              <div>
                <MNButton onClick={() => remove(index)}>
                  <IonIcon
                    slot="start"
                    icon={trashOutline}
                    aria-hidden="true"
                  />{" "}
                  Remove
                </MNButton>
              </div>
            </div>
            <div className="field-row">
              <MNFormInput {...firstNameField} />
              <MNFormInput {...lastNameField} />
            </div>
            <div className="field-row">
              <MNFormInput {...middleNameField} />
              <MNFormInput {...extensionNameField} />
            </div>
            <div className="field-row">
              <MNFormSearchAutoComplete {...firstPackageField} />
            </div>
            <div className="field-row">
              <MNFormSearchAutoComplete {...secondPackageField} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DependentInformation;

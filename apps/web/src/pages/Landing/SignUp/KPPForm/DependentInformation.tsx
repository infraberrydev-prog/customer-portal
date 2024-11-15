import { IonLabel, IonIcon } from "@ionic/react";
import { useCallback } from "react";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../../../components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "../../../../components/forms/MNFormSelectInput/MNFormSelectInput";
import { searchOutline, trashOutline, addOutline } from "ionicons/icons";
import { PACKAGE_PROVIDER } from "./KPPForm";
import { MNButton } from "components/MNButton/MNButton";
import { useFieldArray } from "react-hook-form";

const DependentInformation = () => {
  const { fields, append, remove } = useFieldArray({
    name: "dependents",
  });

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
      {fields.map((_, index) => {
        const firstNameField: MNFormInputProps = {
          label: "First Name",
          name: `dependents.${index}.firstName`,
          type: "text",
          placeholder: "Enter First Name",
        };

        const lastNameField: MNFormInputProps = {
          label: "Last Name",
          name: `dependents.${index}.lastName`,
          type: "text",
          placeholder: "Enter Last Name",
        };

        const middleNameField: MNFormInputProps = {
          label: "Middle Name",
          name: `dependents.${index}.middleName`,
          type: "text",
          placeholder: "Enter Middle Name",
        };

        const extensionNameField: MNFormInputProps = {
          label: "Extension / Suffix",
          name: `dependents.${index}.extensionName`,
          type: "text",
          placeholder: "Jr., Sr., I, II, III, etc. ",
        };

        const firstPackageField: MNFormSelectInputProps = {
          label: "1st Choice of Konsulta Package Provider (KPP)",
          labelIcon: searchOutline,
          name: `dependents.${index}.firstPackage`,
          type: "text",
          placeholder: "Provider Name",
          selectOptions: Object.entries(PACKAGE_PROVIDER).map(
            ([key, value]) => {
              return {
                value: value.name,
                key: key,
                label: value.name,
              };
            }
          ),
          rules: {
            required: "Please provider Name",
          },
          showRequiredMarker: true,
        };

        const secondPackageField: MNFormSelectInputProps = {
          label: "2nd Choice of Konsulta Package Provider (KPP)",
          labelIcon: searchOutline,
          name: `dependents.${index}.secondPackage`,
          type: "text",
          placeholder: "Provider Name",
          selectOptions: Object.entries(PACKAGE_PROVIDER).map(
            ([key, value]) => {
              return {
                value: value.name,
                key: key,
                label: value.name,
              };
            }
          ),
        };

        return (
          <div className="fields-container" key={index}>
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
              <MNFormSelectInput {...firstPackageField} />
            </div>
            <div className="field-row">
              <MNFormSelectInput {...secondPackageField} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DependentInformation;

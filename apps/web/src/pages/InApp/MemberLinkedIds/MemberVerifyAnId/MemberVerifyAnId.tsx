import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./MemberVerifyAnId.scss";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useBreakpoint } from "utils/global";
import { IonLabel } from "@ionic/react";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  VERIFY_IDS_CONFIG,
  VERIFY_NATIONAL_ID_TYPE_CONFIG,
} from "types/Global/constants";
import { FormProvider, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useMNDialogStore } from "components/MNDialog/store";
import MemberIdFileUpload from "../MemberIdFileUpload/MemberIdFileUpload";
import { MNButton } from "components/MNButton/MNButton";
import MemberLinkIdSuccessDialog from "../MemberLinkIdSuccessDialog/MemberLinkIdSuccessDialog";
import {
  MNFormRadioBox,
  MNFormRadioBoxProps,
} from "components/forms/MNFormRadioBox/MNFormRadioBox";

const MemberVerifyAnId = () => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();

  const useFormMethods = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { watch } = useFormMethods;
  const selectedId = watch("selectId");

  const selectIdField: MNFormSelectInputProps = {
    label: "Select ID",
    name: "selectId",
    type: "text",
    placeholder: "Select ID",
    showRequiredMarker: true,
    selectOptions: Object.entries(VERIFY_IDS_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Please select an ID",
    },
  };

  const verifyNationalIdBy: MNFormRadioBoxProps = {
    radioOption: Object.entries(VERIFY_NATIONAL_ID_TYPE_CONFIG).map(
      ([key, value]) => {
        return {
          value: value.id,
          key: key,
          label: value.name,
        };
      }
    ),
    label: "Verify Your National ID By",
    name: "verifyNationalIdBy",
    className: "ion-no-padding ion-no-margin radio-group",
    rules: {
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter First Name",
    rules: {
      required: "This field is required.",
    },
  };

  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middleName",
    type: "text",
    showOptionalMarker: true,
    placeholder: "Enter Middle Name",
  };

  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Last Name",
    rules: {
      required: "This field is required.",
    },
  };

  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extensionName",
    type: "text",
    showOptionalMarker: true,
    placeholder: "Jr., Sr., I, II, III, etc.",
  };

  const nationalIdNumberField: MNFormInputProps = {
    label: "National ID Card Number",
    name: "nationalIdNumber",
    type: "text",
    placeholder: "Enter ID Number",
    showOptionalMarker: true,
    maxlength: 13,
  };

  const idNumberField: MNFormInputProps = {
    label: "ID Number",
    name: "idNumber",
    type: "text",
    placeholder: "Enter ID Number",
    showRequiredMarker: true,
    maxlength: 13,
    rules: {
      required: "Please enter ID Number",
    },
  };

  return (
    <MNPageNavAnimation>
      <div className={`link-id-details-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="link-id-details-header">
          <IonLabel>Verify an ID</IonLabel>
        </div>
        <FormProvider {...useFormMethods}>
          <div className="link-id-details-container">
            <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
              <div className="mn-flex">
                <MNFormSelectInput
                  className="mi-select-id-input"
                  {...selectIdField}
                />
              </div>
              {selectedId?.value === "nationalId" ? (
                <>
                  <div className="mn-flex">
                    <MNFormRadioBox {...verifyNationalIdBy} />
                  </div>
                  <div className="mm-view-details-content-row">
                    <div className="mm-view-details-content cols-8">
                      <div className="mn-flex">
                        <MNFormInput
                          className="mi-first-name-inputs"
                          {...firstNameField}
                        />
                      </div>
                    </div>
                    <div className="mm-view-details-content cols-8">
                      <div className="mn-flex">
                        <MNFormInput
                          className="mi-middle-name-inputs"
                          {...middleNameField}
                        />
                      </div>
                    </div>
                    <div className="mm-view-details-content cols-4">
                      <div className="mn-flex">
                        <MNFormInput
                          className="mi-last-name-inputs"
                          {...lastNameField}
                        />
                      </div>
                    </div>
                    <div className="mm-view-details-content cols-4">
                      <div className="mn-flex">
                        <MNFormInput
                          className="mi-extension-name-inputs"
                          {...extensionNameField}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mn-flex">
                    <MNFormInput
                      className="mi-id-number-input"
                      {...nationalIdNumberField}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="mn-flex">
                    <MNFormInput
                      className="mi-id-number-input"
                      {...idNumberField}
                    />
                  </div>
                  <div>
                    <IonLabel className={`mn-label ${breakpoint}`}>
                      ID Photo (Front)
                      <span className="required">*</span>
                    </IonLabel>
                    <MemberIdFileUpload />
                  </div>
                  <div>
                    <IonLabel className={`mn-label ${breakpoint}`}>
                      ID Photo (Back)
                      <span className="optional">(Optional)</span>
                    </IonLabel>
                    <MemberIdFileUpload />
                  </div>
                </>
              )}

              <MNButton
                className={`confirm-btn ${breakpoint}`}
                color="primary"
                onClick={() => {
                  showDialog({
                    dialogComponent: <MemberLinkIdSuccessDialog />,
                    hideCloseBtn: true,
                  });
                }}
                children={<>Confirm</>}
              />
            </div>
          </div>
        </FormProvider>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberVerifyAnId;

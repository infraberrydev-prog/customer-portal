import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./MemberVerifyAnId.scss";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useBreakpoint } from "utils/global";
import { IonLabel } from "@ionic/react";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { VALID_IDS_CONFIG } from "types/Global/constants";
import { FormProvider, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useMNDialogStore } from "components/MNDialog/store";
import MemberIdFileUpload from "../MemberIdFileUpload/MemberIdFileUpload";
import { MNButton } from "components/MNButton/MNButton";
import MemberLinkIdSuccessDialog from "../MemberLinkIdSuccessDialog/MemberLinkIdSuccessDialog";

const MemberVerifyAnId = () => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();

  const useFormMethods = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  // const { handleSubmit, watch } = useFormMethods;

  const selectIdField: MNFormSelectInputProps = {
    label: "Select ID",
    name: "selectId",
    type: "text",
    placeholder: "Select ID",
    showRequiredMarker: true,
    // implement If the user has already linked an ID and tries to link again, the ID that has already been linked will be disabled.
    selectOptions: Object.entries(VALID_IDS_CONFIG).map(([key, value]) => {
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

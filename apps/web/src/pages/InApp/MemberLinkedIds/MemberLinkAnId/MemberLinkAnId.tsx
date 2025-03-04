import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./MemberLinkAnId.scss";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useBreakpoint } from "utils/global";
import { IonIcon, IonLabel } from "@ionic/react";
import { informationCircleOutline } from "ionicons/icons";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { VALID_IDS_CONFIG } from "types/Global/constants";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useMNDialogStore } from "components/MNDialog/store";
import ListOfValidIdsDialog from "../ListOfValidIdsDialog/ListOfValidIdsDialog";
import { MNButton } from "components/MNButton/MNButton";
import MemberLinkIdSuccessDialog from "../MemberLinkIdSuccessDialog/MemberLinkIdSuccessDialog";
import MNFormFileInput, {
  MNFormFileInputProps,
} from "components/forms/MNFormFileInput/MNFormFileInput";
import { showToast } from "components/MNToastMessage/MNToastMessage";

interface iLinkAnIdForm {
  selectId: {
    id: string;
    value: string;
  };
  idNumber: string;
  idPhotoFront: File;
  idPhotoBack?: File;
}

const MemberLinkAnId = () => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();

  const useFormMethods = useForm<iLinkAnIdForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { handleSubmit } = useFormMethods;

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

  const idPhotoFrontField: MNFormFileInputProps = {
    name: "idPhotoFront",
    label: "ID Photo (Front)",
    maxSize: 5,
    acceptedFileTypes: [".jpg", ".jpeg", ".png"],
    showRequiredMarker: true,
    rules: {
      required: "ID Photo Front is required",
    },
    onFileSelected: (file) => {
      console.log("File selected:", file);
    },
    onFileError: (hasError) => {
      if (hasError) {
        console.log("File selection error occurred!");
      }
    },
  };

  const idPhotoBackField: MNFormFileInputProps = {
    name: "idPhotoBack",
    label: "ID Photo (Back)",
    maxSize: 5,
    acceptedFileTypes: [".jpg", ".jpeg", ".png"],
    showOptionalMarker: true,
    onFileSelected: (file) => {
      console.log("File selected:", file);
    },
    onFileError: (hasError) => {
      if (hasError) {
        console.log("File selection error occurred!");
      }
    },
  };

  const onSubmit: SubmitHandler<iLinkAnIdForm> = async (data) => {
    try {
      console.log("API call here", data);
      showDialog({
        dialogComponent: <MemberLinkIdSuccessDialog />,
        hideCloseBtn: true,
      });
    } catch (error) {
      console.log("error -- ", error);
      showToast("error", {
        message: "Error response from backend",
      });
    }
  };

  return (
    <MNPageNavAnimation>
      <div className={`link-id-details-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="link-id-details-header">
          <IonLabel>Link an ID</IonLabel>
          <IonIcon
            className="info-icon"
            color={"#60656D"}
            onClick={() => {
              showDialog({
                dialogComponent: <ListOfValidIdsDialog />,
              });
            }}
            src={informationCircleOutline}
          />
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
                <MNFormFileInput {...idPhotoFrontField} />
              </div>
              <div>
                <MNFormFileInput {...idPhotoBackField} />
              </div>
              <MNButton
                className={`confirm-btn ${breakpoint}`}
                color="primary"
                onClick={handleSubmit(onSubmit)}
                children={<>Confirm</>}
              />
            </div>
          </div>
        </FormProvider>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberLinkAnId;

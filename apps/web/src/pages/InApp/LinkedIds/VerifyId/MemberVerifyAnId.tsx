import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./MemberVerifyAnId.scss";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { IonLabel } from "@ionic/react";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  VERIFY_IDS_CONFIG,
  VERIFY_NATIONAL_ID_TYPE_CONFIG,
  verifyIdsType,
} from "types/Global/constants";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useMNDialogStore } from "components/MNDialog/store";
import { MNButton } from "components/MNButton/MNButton";
import { useEffect } from "react";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import MNFormFileInput, {
  MNFormFileInputProps,
} from "components/forms/MNFormFileInput/MNFormFileInput";
import { verifyMemberPin } from "services/memberManagement";
import { useAuthStore } from "stores/global/auth";
import MemberVerifyIdSuccessDialog from "./MemberVerifyIdSuccessDialog/MemberVerifyIdSuccessDialog";
import { AxiosError } from "axios";

interface iVerifyAnIdForm {
  selectId: {
    id: string;
    value: verifyIdsType | string;
  };
  idNumber: string;
  verifyNationalIdBy?: string;
  idPhotoFront: File | null;
  idPhotoBack?: File | null;
}

const MemberVerifyAnId = () => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();

  const useFormMethods = useForm<iVerifyAnIdForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      selectId: {
        id: "",
        value: "",
      },
      idNumber: "",
      verifyNationalIdBy: "",
      idPhotoFront: {} as File,
      idPhotoBack: {} as File,
    },
  });

  const {
    watch,
    setValue,
    handleSubmit,
    formState: { isValid, isLoading },
  } = useFormMethods;
  const selectedId = watch("selectId");

  const onSubmit: SubmitHandler<iVerifyAnIdForm> = async (data) => {
    try {
      if (data.selectId.value === VERIFY_IDS_CONFIG.philHealthId.id) {
        const response = await verifyMemberPin({
          externalId: String(authUser?.profile?.id),
          philhealthId: data?.idNumber,
        });
        if (response.isValid && response.message === "Matched") {
          showDialog({
            dialogComponent: (
              <MemberVerifyIdSuccessDialog
                idTitle={
                  VERIFY_IDS_CONFIG[data.selectId.value as verifyIdsType].name
                }
                idNumber={data.idNumber}
              />
            ),
            hideCloseBtn: true,
          });
        }
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
    }
  };

  useEffect(() => {
    if (selectedId.value === "nationalId") {
      setValue(
        "verifyNationalIdBy",
        VERIFY_NATIONAL_ID_TYPE_CONFIG.personalInfo?.id
      );
    }
  }, [selectedId]);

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

  const idNumberField: MNFormInputProps = {
    label: "PhilHealth Number",
    name: "idNumber",
    type: "text",
    placeholder: "PhilHealth Number",
    showRequiredMarker: true,
    maxlength: 13,
    rules: {
      required: "Please enter PhilHealth Number",
    },
  };

  return (
    <MNPageNavAnimation>
      <div className={`link-id-details-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div className="link-id-details-header">
          <IonLabel>Verify ID</IonLabel>
        </div>
        <FormProvider {...useFormMethods}>
          <div className={`link-id-details-container ${breakpoint}`}>
            <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
              <div className="mn-flex">
                <MNFormSelectInput
                  className="mi-select-id-input"
                  {...selectIdField}
                />
              </div>
              {selectedId?.value === VERIFY_IDS_CONFIG.philHealthId.id && (
                <div className="mi-id-note">
                  Only PhilHealth members can be verified; dependents are not
                  included.
                </div>
              )}

              <>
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
              </>

              <MNButton
                className={`confirm-btn ${breakpoint}`}
                color="primary"
                onClick={handleSubmit(onSubmit)}
                disabled={!isValid || isLoading}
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

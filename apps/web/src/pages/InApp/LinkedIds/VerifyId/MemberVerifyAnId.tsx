import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./MemberVerifyAnId.scss";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { IonLabel } from "@ionic/react";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { VERIFY_IDS_CONFIG } from "types/Global/constants";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useMNDialogStore } from "components/MNDialog/store";
import { MNButton } from "components/MNButton/MNButton";
import { useEffect, useState } from "react";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import MNFormFileInput, {
  MNFormFileInputProps,
} from "components/forms/MNFormFileInput/MNFormFileInput";
import { verifyMemberPin } from "services/memberManagement";
import { useAuthStore } from "stores/global/auth";
import MemberVerifyIdSuccessDialog from "./MemberVerifyIdSuccessDialog/MemberVerifyIdSuccessDialog";
import { AxiosError } from "axios";
import { find, isEmpty } from "lodash";
import { iMemberLinkedId } from "../../../../types/User/users";
import { formatPhicNumber } from "../../../../utils/lib/common";
import { useInitAuthUser } from "../../../../utils/hooks/useInitAuthUser";
import { iFormSearchDropdownProps } from "../../../../types/Global/global";

interface iVerifyAnIdForm {
  selectId: iFormSearchDropdownProps;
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
        value: VERIFY_IDS_CONFIG.philHealthId.id,
        label: VERIFY_IDS_CONFIG.philHealthId.name,
        key: VERIFY_IDS_CONFIG.philHealthId.id as string,
      },
      idNumber: "",
      verifyNationalIdBy: "",
      idPhotoFront: {} as File,
      idPhotoBack: {} as File,
    },
  });

  const { handleRefetchUserData } = useInitAuthUser();
  const {
    watch,
    resetField,
    handleSubmit,
    formState: { isValid, isLoading },
  } = useFormMethods;
  const selectedId = watch("selectId");

  const onSubmit: SubmitHandler<iVerifyAnIdForm> = async (data) => {
    try {
      if (data.selectId.value === VERIFY_IDS_CONFIG.philHealthId.id) {
        const response = await verifyMemberPin({
          externalId: String(authUser?.profile?.id),
          philhealthId: data?.idNumber.replace(/-/g, ""),
        });
        if (response.isValid && response.message === "Matched") {
          handleRefetchUserData();
          showDialog({
            dialogComponent: (
              <MemberVerifyIdSuccessDialog
                idTitle={VERIFY_IDS_CONFIG.philHealthId.name}
                idNumber={formatPhicNumber(data.idNumber)}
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
    rules: {
      required: "Please enter PhilHealth Number",
      pattern: {
        value: /^\d{2}-\d{9}-\d$/,
        message: "Invalid PhilHealth Number",
      },
    },
  };

  const [defaultVal, setDefaultVal] = useState<string | undefined>();

  useEffect(() => {
    if (authUser && selectedId.value === VERIFY_IDS_CONFIG.philHealthId.id) {
      const idDetails = find(
        authUser?.verifyIds,
        (id: iMemberLinkedId) => id.type === VERIFY_IDS_CONFIG.philHealthId.id
      );

      if (idDetails) {
        setDefaultVal(formatPhicNumber(idDetails.idNo));
        resetField("idNumber", {
          defaultValue: formatPhicNumber(idDetails.idNo),
        });
      }
    }
  }, [authUser, selectedId]);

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
                    disabled={!isEmpty(defaultVal)}
                    className="mi-id-number-input"
                    {...idNumberField}
                    mask={{
                      mask: [
                        ...Array(2).fill(/\d/),
                        "-",
                        ...Array(9).fill(/\d/),
                        "-",
                        ...Array(1).fill(/\d/),
                      ],
                    }}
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

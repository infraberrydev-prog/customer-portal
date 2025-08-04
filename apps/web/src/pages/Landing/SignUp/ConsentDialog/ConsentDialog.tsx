import { IonLabel } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
import { memo } from "react";
import "./ConsentDialog.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { useFormsStore } from "../../../../stores/global/forms";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { InfoBlueCircleIcon } from "assets/index";
import { AxiosError } from "axios";
//import { signUpKppUser, signUpUser } from "../../../../services/auth";
import { KPPInformation, SignUpMediflex } from "../../../../types/User/users";
import dayjs from "dayjs";
import { useAuthStore } from "../../../../stores/global/auth";
//import { useInitAuthUser } from "../../../../utils/hooks/useInitAuthUser";
import { DEFAULT_DATE_FORMAT } from "../../../../utils/lib/validations";
import { signUpKppUser } from "../../../../services/auth";
import { acceptConsent } from "../../../../services/auth";
import { ConsentModuleType } from "../../../../types/Global/global";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";

const ConsentDialog = () => {
  const { showDialog, hideDialog } = useMNDialogStore();
  const { setFormLoading, formLoading } = useFormsStore();
  const [
    signUpFormValues,
    setSuccessSignUp,
    kppFormValues,
    //setSuccessUser,
    //setSuccessKonsulta,
  ] = useSignUpStore(
    (store) => [
      store.signUpFormValues,
      store.setSuccessSignUp,
      store.kppFormValues,
      //store.setSuccessUser,
      //store.setSuccessKonsulta,
    ],
    shallow
  );
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);
  //const { handleRefetchUserData } = useInitAuthUser();
  const breakpoint = useBreakpoint();

  const handleSignUp = async ({ module }: { module: ConsentModuleType }) => {
    setFormLoading(true);

    try {
      const kppData = kppFormValues
        ? ({
            philhealth_id: kppFormValues.philHealthId,
            membership_type: kppFormValues.memberType,
            registration_type: kppFormValues.registrationType,
            ...(kppFormValues.previousPackage && {
              previous_provider: kppFormValues.previousPackage.value ?? "",
            }),
            first_choice_provider: kppFormValues.firstPackage.value,
            ...(kppFormValues.secondPackage && {
              second_choice_provider: kppFormValues.secondPackage.value,
            }),
            ...(kppFormValues.dependents &&
              !isEmpty(kppFormValues.dependents) && {
                dependent: kppFormValues.dependents.map((item) => {
                  return {
                    first_name: item.firstName,
                    middle_name: item.middleName,
                    lastname: item.lastName,
                    suffix: item.extensionName,
                    first_choice_provider: item.firstPackage?.value,
                    ...(item.secondPackage && {
                      second_choice_provider: item.secondPackage?.value,
                    }),
                  };
                }),
              }),
          } as KPPInformation)
        : null;

      if (authUser && kppData) {
        // console.log("Signing up KPP user with:", kppData);

        await signUpKppUser({
          email: authUser.profile.personal.email || "",
          memberExternalID: authUser.profile.id,
          kppInformation: kppData,
        });
        await acceptConsent({
          memberId: authUser.profile.id,
          module: module,
          isAccepted: true,
        });
        showToast("success", {
          message:
            "Successfully registered for KPP. Your profile has been updated.",
          hideIcon: true,
        });
        // Optionally, refresh user data
        // handleRefetchUserData(); // Uncomment if needed
      } else {
        // console.error("Missing authUser or kppData:", { authUser, kppData });
        showToast("error", { message: "Invalid sign-up data." });
      }

      const userSignUp =
        signUpFormValues && !isEmpty(signUpFormValues)
          ? ({
              roleId: 2, // todo: integrate correct RBAC here
              email: signUpFormValues?.emailAddress,
              firstName: signUpFormValues?.firstName,
              middleName: signUpFormValues?.middleName,
              lastName: signUpFormValues?.lastName,
              suffix: signUpFormValues?.extensionName,
              phoneNumber: signUpFormValues?.contactNumber,
              gender: signUpFormValues?.gender.value,
              birthDate: dayjs(signUpFormValues?.dateOfBirth)
                .format(DEFAULT_DATE_FORMAT)
                .toString(),
              address: signUpFormValues?.streetAddress,
              city:
                signUpFormValues &&
                signUpFormValues.municipalityCity &&
                signUpFormValues?.municipalityCity.value,
              postalCode: signUpFormValues?.zipCode,
              isKppMember: signUpFormValues?.kppSignUp === "yes" ? true : false,
              ...(signUpFormValues?.kppSignUp === "yes" &&
                kppFormValues && { data: kppData }),
            } as SignUpMediflex)
          : null;

      console.log("userSignUp --- ", userSignUp);
      /*if (userSignUp && !authUser) {
        const response = await signUpUser(userSignUp);
         if (response && response.user && response.konsulta) {
           setSuccessUser({ userDetails: response.user });
           setSuccessKonsulta(response.konsulta);
         } else {
          console.error("Unexpected response structure: ", response);
         }
       } else if (authUser && kppData) {
         await signUpKppUser({
           email: authUser.profile.personal.email,
           kppInformation: kppData,
         });
         handleRefetchUserData();
       }*/
      showToast("success", {
        message: authUser
          ? "Successfully registered. You can now view your Konsulta profile in Mediflex."
          : "Successfully registered. Check your email to access your new Mediflex account.",
        hideIcon: true,
      });
      setSuccessSignUp(true);
      hideDialog();
      setFormLoading(false);
    } catch (error) {
      // console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError.statusCode === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      } else {
        showToast("error", {
          message: errorResp,
        });
      }
      setFormLoading(false);
    }
  };

  return (
    <div className={`consent-dialog ${breakpoint}`}>
      <div className="consent-ctnr">
        <InfoBlueCircleIcon />
        <IonLabel className="consent-title">Confirm Information</IonLabel>
        <IonLabel className="consent-text">
          By submitting, you confirm that the information provided is accurate
          and agree to sign up for Mediflex.
        </IonLabel>
      </div>

      <div className="consent-action-btns">
        <MNButton
          fill="outline"
          color="primary"
          onClick={hideDialog}
          disabled={formLoading}
        >
          Cancel
        </MNButton>
        <MNButton
          color="primary"
          onClick={() => {
            handleSignUp({ module: "kppregistration" });
          }}
          isFormComponent
        >
          Yes, confirm
        </MNButton>
      </div>
    </div>
  );
};

export default memo(ConsentDialog);

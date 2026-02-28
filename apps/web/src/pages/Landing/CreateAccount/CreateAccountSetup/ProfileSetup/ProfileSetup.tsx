import "./ProfileSetup.scss";
import { iFormSearchDropdownProps, iGenericLookUpObj } from "types/Global/global";
import { getBarangays, getCityMunicipals, getProvinces } from "services/location";
import { useBreakpoint } from "utils/global";
import { useFormContext } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { useEmailValidationExistence } from "utils/hooks/useEmailValidation";
import { AddressFormProps } from "utils/forms/addressInfo";
import { MemberInfoFormProps } from "utils/forms/memberInfo";
import { CivilStatusType, GenderType } from "types/Global/constants";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNFormSelectInput } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { MNFormDateInputV2, MNFormDateInputV2Props } from "components/forms/MNFormDateInputV2/MNFormDateInputV2";
import MNFormSearchAutoComplete from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";

export interface iProfileSetupForm {
  emailAddress: string;
  mobileNumber: string;
  firstName: string;
  lastName: string;
  middleName: string;
  suffix?: string;
  gender: iGenericLookUpObj<GenderType> | iFormSearchDropdownProps | string;
  dateOfBirth: string;
  civilStatus: iGenericLookUpObj<CivilStatusType> | iFormSearchDropdownProps | string;
  currentStreetAddress: string;
  currentProvince: iFormSearchDropdownProps | string;
  currentMunicipality: iFormSearchDropdownProps | string;
  currentBarangay: iFormSearchDropdownProps | string;
  currentZipCode?: string;
  motherMaidenFirstName: string;
  motherMaidenMiddleName: string;
  motherMaidenLastName: string;
}

const ProfileSetup = () => {
  const { watch, setError, clearErrors } = useFormContext<iProfileSetupForm>();
  const province = watch("currentProvince");
  const municipality = watch("currentMunicipality");
  const breakpoint = useBreakpoint();
  
  const { data: respProvinces } = useQuery({
    queryKey: ["GET_CURRENT_ALL_PROVINCES"],
    queryFn: () => getProvinces({}),
  });

  const { 
    data: respCityMunicipal, 
    isFetching: isFetchingCityMunicipals 
  } = useQuery({
    queryKey: ["GET_CURRENT_CITY_MUNICIPALS", province],
    queryFn: () =>
      getCityMunicipals({
        provinceCode: 
          (province as iFormSearchDropdownProps)?.value?.toString(),
      }),
    enabled: !!province,
  });

  const { 
    data: respBarangay, 
    isFetching: isFetchingBarangays 
  } = useQuery({
    queryKey: ["GET_CURRENT_BARANGAYS", municipality],
    queryFn: () =>
      getBarangays({
        cityMunicipalCode: 
          (municipality as iFormSearchDropdownProps)?.value?.toString(),
      }),
    enabled: !!municipality,
  });

  const email = watch("emailAddress");
  const memberFormProps = MemberInfoFormProps();
  const isValidatingEmail = useEmailValidationExistence(email, setError, clearErrors);

  const addressFormProps = AddressFormProps({
    provinces: respProvinces?.data || [],
    cityMunicipals: respCityMunicipal?.data || [],
    barangays: respBarangay?.data || [],
    isFetchingCityMunicipals: isFetchingCityMunicipals,
    isFetchingBarangays: isFetchingBarangays,
  });
  
  const memberInformation = () => (
    <>
      <div className="profile-setup-header">
        <div className="profile-setup-header-title">Member Information</div>
      </div>
      <div className="mn-flex column gap-8">
        <div className="mn-flex row gap-16">
          <MNFormInput 
            {...memberFormProps.emailAddressField}
            isValidating={isValidatingEmail}
          />
          <MNFormInput {...memberFormProps.mobileNumberField} />
        </div>
        <div className="mn-flex row gap-16">
          <MNFormInput {...memberFormProps.firstNameField} />
          <MNFormInput {...memberFormProps.lastNameField} />
        </div>
        <div className="mn-flex row gap-16">
          <MNFormInput {...memberFormProps.middleNameField} />
          <MNFormInput {...memberFormProps.extensionNameField} />
        </div>      
        <div className="mn-flex row gap-16">
          <MNFormSelectInput {...memberFormProps.genderField} />
          <MNFormDateInputV2 
            {...memberFormProps.dateOfBirthField as MNFormDateInputV2Props} 
            isFormComponent 
          />
        </div>     
        <div className="mn-flex row gap-16 col-2">
          <MNFormSelectInput {...memberFormProps.civilStatusField} />
        </div>
      </div>
    </>
  );

  const currentAddress = () => (
    <>
      <div className="profile-setup-header">
        <div className="profile-setup-header-title">Current Address</div>
      </div>
      <div className="mn-flex column gap-8">
        <div className="mn-flex row gap-16">
          <MNFormInput {...addressFormProps.currentStreetAddressField} />
        </div>
        <div className="mn-flex row gap-16">
          <MNFormSearchAutoComplete {...addressFormProps.currentProvinceField} />
          <MNFormSelectInput {...addressFormProps.currentMunicipalityField} />
        </div>    
        <div className="mn-flex row gap-16">
          <MNFormSelectInput {...addressFormProps.currentBarangayField} />
          <MNFormInput {...addressFormProps.currentZipCodeField} />
        </div>
      </div>
    </>
  );

  const motherMaidenName = () => (
    <>
      <div className="profile-setup-header">
        <div className="profile-setup-header-title">Mother's Maiden Name</div>
      </div>
      <div className="mn-flex column gap-8">
        <MNFormInput {...memberFormProps.motherFirstNameField} />
        <MNFormInput {...memberFormProps.motherMiddleNameField} />
        <MNFormInput {...memberFormProps.motherLastNameField} />
      </div>    
    </>
  );

  return (
    <div className={`profile-setup ${breakpoint}`}>
      <div className="profile-setup-section">
        {memberInformation()}
        {currentAddress()}
        {motherMaidenName()}
      </div>
    </div>
  );
};

export default ProfileSetup;
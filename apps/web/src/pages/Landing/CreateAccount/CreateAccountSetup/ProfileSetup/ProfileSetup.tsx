import "./ProfileSetup.scss";
import { useBreakpoint } from "utils/global";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { iProfileSetupForm, ProfileSetupFormProps } from "./form";
import { MNFormSelectInput } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { MNFormDateInputV2 } from "components/forms/MNFormDateInputV2/MNFormDateInputV2";
import MNFormSearchAutoComplete from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useFormContext } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { getBarangays, getCityMunicipals, getProvinces } from "services/location";
import { iFormSearchDropdownProps } from "types/Global/global";

const ProfileSetup = () => {
  const { watch } = useFormContext<iProfileSetupForm>();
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

  const formProps = ProfileSetupFormProps({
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
          <MNFormInput {...formProps.emailAddressField} />
          <MNFormInput {...formProps.mobileNumberField} />
        </div>
        <div className="mn-flex row gap-16">
          <MNFormInput {...formProps.firstNameField} />
          <MNFormInput {...formProps.lastNameField} />
        </div>
        <div className="mn-flex row gap-16">
          <MNFormInput {...formProps.middleNameField} />
          <MNFormInput {...formProps.extensionNameField} />
        </div>      
        <div className="mn-flex row gap-16">
          <MNFormSelectInput {...formProps.genderField} />
          <MNFormDateInputV2 {...formProps.dateOfBirthField} isFormComponent />
        </div>     
        <div className="mn-flex row gap-16 col-2">
          <MNFormSelectInput {...formProps.civilStatusField} />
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
          <MNFormInput {...formProps.currentStreetAddressField} />
        </div>
        <div className="mn-flex row gap-16">
          <MNFormSearchAutoComplete {...formProps.currentProvinceField} />
          <MNFormSelectInput {...formProps.currentMunicipalityField} />
        </div>    
        <div className="mn-flex row gap-16">
          <MNFormSelectInput {...formProps.currentBarangayField} />
          <MNFormInput {...formProps.currentZipCodeField} />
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
        <MNFormInput {...formProps.motherFirstNameField} />
        <MNFormInput {...formProps.motherMiddleNameField} />
        <MNFormInput {...formProps.motherLastNameField} />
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
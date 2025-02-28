import "./AddressDetailsForm.scss";
import { iSearchSelectOptions } from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import PermanentAddressInfo from "./PermanentAddressInfo/PermanentAddressInfo";
import CurrentAddressInfo from "./CurrentAddressInfo/CurrentAddressInfo";

export interface iEmployeeAddressForm {
  currentStreetAddress: string;
  currentProvince: string | iSearchSelectOptions;
  currentMunicipality: string | iSearchSelectOptions;
  currentBarangay: string | iSearchSelectOptions;
  currentZipCode?: string;
  permanentStreetAddress: string;
  permanentProvince: string | iSearchSelectOptions;
  permanentMunicipality: string | iSearchSelectOptions;
  permanentBarangay: string | iSearchSelectOptions;
  permanentZipCode?: string;
}

const AddressDetailsForm = () => {
  return (
    <div className="mm-view-details">
      <CurrentAddressInfo />
      <PermanentAddressInfo />
    </div>
  );
};

export default AddressDetailsForm;

import "./AddressDetailsForm.scss";
import PermanentAddressInfo from "./PermanentAddressInfo/PermanentAddressInfo";
import CurrentAddressInfo from "./CurrentAddressInfo/CurrentAddressInfo";
import {
  iFormSearchDropdownProps,
  iGenericLookUpObj,
} from "../../../../../../types/Global/global";

export interface iCurrentAddressForm {
  currentStreetAddress: string;
  currentProvince: iFormSearchDropdownProps | iGenericLookUpObj;
  currentMunicipality: iFormSearchDropdownProps | iGenericLookUpObj | null;
  currentBarangay: iFormSearchDropdownProps | iGenericLookUpObj | null;
  currentZipCode?: string;
}
export interface iPermanentAddressForm {
  permanentStreetAddress: string;
  permanentProvince: iFormSearchDropdownProps | iGenericLookUpObj;
  permanentMunicipality: iFormSearchDropdownProps | iGenericLookUpObj | null;
  permanentBarangay: iFormSearchDropdownProps | iGenericLookUpObj | null;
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

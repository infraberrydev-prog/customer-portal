import "./AddressDetailsForm.scss";
import PermanentAddressInfo from "./PermanentAddressInfo/PermanentAddressInfo";
import CurrentAddressInfo from "./CurrentAddressInfo/CurrentAddressInfo";
import { iGenericLookUpObj } from "../../../../../../types/Global/global";
import { iSearchSelectOptions } from "../../../../../../components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { iSelectOptions } from "../../../../../../components/forms/MNFormSelectInput/MNFormSelectInput";

export interface iAddressDetailsForm {
  currentStreetAddress: string;
  currentProvince: iSearchSelectOptions | iGenericLookUpObj;
  currentMunicipality: iSelectOptions | iGenericLookUpObj;
  currentBarangay: iSelectOptions | iGenericLookUpObj;
  currentZipCode?: string;
  permanentStreetAddress: string;
  permanentProvince: iSearchSelectOptions | iGenericLookUpObj;
  permanentMunicipality: iSelectOptions | iGenericLookUpObj;
  permanentBarangay: iSelectOptions | iGenericLookUpObj;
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

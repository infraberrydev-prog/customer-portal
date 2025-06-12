import { IonLabel } from "@ionic/react";
import "./MemberContactInfo.scss";
import { KeyValuePair } from "../../KeyValuePair/KeyValuePair";
import { useBreakpoint } from "../../../../../utils/global";
import { useAuthStore } from "../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { isEmpty } from "lodash";
import { formatToTitleCase } from "utils/lib/common";

const MemberContactInfo = () => {
  // TODO: REVISIT - Need Data and types alignment from API BE new response - temp - use the authUser
  const breakpoint = useBreakpoint();
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);
  return (
    <div
      className={`kpp-contact-info mn-card secondary mn-border-color ${breakpoint}`}
    >
      <IonLabel className="card-title">Contact Information</IonLabel>
      <div className="kpp-info-items mn-flex gap-8">
        <KeyValuePair
          className="contact-item"
          keyText="Street Address"
          value={
            authUser && !isEmpty(authUser.address)
              ? formatToTitleCase(authUser.address?.currentAddress?.streetAddress)
              : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="Province"
          value={
            authUser && !isEmpty(authUser.address)
              ? authUser.address?.currentAddress?.province.description
              : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="Municipality / City"
          value={
            authUser && !isEmpty(authUser.address)
              ? authUser.address?.currentAddress?.cityMunicipality.description
              : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="ZIP Code"
          value={
            authUser && !isEmpty(authUser.address)
              ? authUser.address?.currentAddress?.zipCode
              : "N/A"
          }
        />
      </div>
      <div className="kpp-info-items mn-flex gap-8">
        <KeyValuePair
          className="contact-item"
          keyText="Email Address"
          value={
            authUser && authUser.profile.personal.email
              ? authUser.profile.personal.email
              : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="Contact Number"
          value={
            authUser ? `+63${authUser.profile.personal.contactNumber}` : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="Date of Registration"
          value={
            // authUser
            //   ? dayjs(authUser.dateRegistered).format("DD-MM-YYYY")
            //   : "N/A"
            "N/A"
          }
        />
      </div>
    </div>
  );
};

export default MemberContactInfo;

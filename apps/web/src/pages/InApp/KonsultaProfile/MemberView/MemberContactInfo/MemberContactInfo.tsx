import { IonLabel } from "@ionic/react";
import "./MemberContactInfo.scss";
import { KeyValuePair } from "../../KeyValuePair/KeyValuePair";
import { useBreakpoint } from "../../../../../utils/global";
import { useAuthStore } from "../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import dayjs from "dayjs";
import { isEmpty } from "lodash";

const MemberContactInfo = () => {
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
            authUser && !isEmpty(authUser.userDetails.address)
              ? authUser.userDetails.address
              : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="Province"
          value={
            authUser && !isEmpty(authUser.userDetails.provinceName)
              ? authUser.userDetails.provinceName
              : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="Municipality / City"
          value={
            authUser && !isEmpty(authUser.userDetails.cityMunicipalName)
              ? authUser.userDetails.cityMunicipalName
              : "N/A"
          }
        />
        <KeyValuePair
          className="contact-item"
          keyText="ZIP Code"
          value={
            authUser && !isEmpty(authUser.userDetails.postalCode)
              ? authUser.userDetails.postalCode
              : "N/A"
          }
        />
      </div>
      <div className="kpp-info-items mn-flex gap-8">
        <KeyValuePair
          className="contact-item"
          keyText="Email Address"
          value={authUser ? authUser.userDetails.email : "N/A"}
        />
        <KeyValuePair
          className="contact-item"
          keyText="Contact Number"
          value={authUser ? `+63${authUser.userDetails.phoneNumber}` : "N/A"}
        />
        <KeyValuePair
          className="contact-item"
          keyText="Date of Registration"
          value={
            authUser
              ? dayjs(authUser.userDetails.dateRegistered).format("DD-MM-YYYY")
              : "N/A"
          }
        />
      </div>
    </div>
  );
};

export default MemberContactInfo;

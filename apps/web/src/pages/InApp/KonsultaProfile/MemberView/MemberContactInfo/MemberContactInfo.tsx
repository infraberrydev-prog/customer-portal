import { IonLabel } from "@ionic/react";
import "./MemberContactInfo.scss";
import { KeyValuePair } from "../../KeyValuePair/KeyValuePair";
import { useBreakpoint } from "../../../../../utils/global";

const MemberContactInfo = () => {
  const breakpoint = useBreakpoint();

  return (
    <div
      className={`kpp-contact-info mn-card secondary mn-border-color ${breakpoint}`}
    >
      <IonLabel className="card-title">Contact Information</IonLabel>
      <div className="kpp-info-items mn-flex">
        <KeyValuePair
          className="contact-item"
          keyText="Street Address"
          value="42 Bel-Air"
        />
        <KeyValuePair
          className="contact-item"
          keyText="Province"
          value="Metro Manila"
        />
        <KeyValuePair
          className="contact-item"
          keyText="Municipality / City"
          value="Taguig"
        />
        <KeyValuePair
          className="contact-item"
          keyText="ZIP Code"
          value="1227"
        />
      </div>
      <div className="kpp-info-items mn-flex">
        <KeyValuePair
          className="contact-item"
          keyText="Email Address"
          value="cardo_dalisay@gmail.com"
        />
        <KeyValuePair
          className="contact-item"
          keyText="Contact Number"
          value="+639166178888"
        />
        <KeyValuePair
          className="contact-item"
          keyText="Date of Registration"
          value="11/11/2024"
        />
      </div>
    </div>
  );
};

export default MemberContactInfo;

import { KeyValuePair } from "../../../KeyValuePair/KeyValuePair";
import "./MemberQRDetails.scss";

const MemberQRDetails = () => {
  return (
    <div className="member-qr-details">
      {/* TODO: update this placeholder once QR implem okay */}
      <div className="qr-code-cntr"></div>
      <div className="qr-details-items">
        <div className="mn-flex">
          <KeyValuePair
            className="qr-details-item"
            keyText="Konsulta ID Number"
            value="183948759"
          />
          <KeyValuePair
            className="qr-details-item"
            keyText="Konsulta Package Provider"
            value="Hi-Precision Diagnostics - Bulacan"
          />
        </div>
        <div className="mn-flex">
          <KeyValuePair
            className="qr-details-item"
            keyText="PhilHealth Number"
            value="09-918274891-5"
          />
          <KeyValuePair
            className="qr-details-item half"
            keyText="Date of Birth"
            value="10/09/1991"
          />
          <KeyValuePair
            className="qr-details-item half"
            keyText="Gender"
            value="Male"
          />
        </div>
      </div>
    </div>
  );
};

export default MemberQRDetails;

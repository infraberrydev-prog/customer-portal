import { IonImg } from "@ionic/react";

import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MNPanel from "components/MNPanel/MNPanel";
import MNStatusBadge from "components/MNStatusBadge/MNStatusBadge";
import { useBreakpoint } from "utils/global";

import NoPurchasedProduct from "assets/no-purchased-product.png";
import "./PurchaseDetails.scss";

// TODO: Add props to pass the product details when API integration
const PurchaseDetails = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPanel className="purchase-main-details">
      <div className="product-card">
        <IonImg src={NoPurchasedProduct} />
      </div>

      <div className="purchase-details">
        <div className="purchase-details__header">
          <h1>Platinum Pass</h1>
          <MNStatusBadge status="active" />
        </div>

        <div className="purchase-details__body">
          <div className={`mn-flex card-number-product-code ${breakpoint}`}>
            {/* Optional */}
            <MNKeyValuePair
              keyText="Card Number"
              className=""
              value={"4649 6580 8173 0098"}
            />
            <MNKeyValuePair
              keyText="Product Code"
              className=""
              value={"MED0160-123456"}
            />
          </div>
          <MNKeyValuePair
            keyText="Full Name"
            className=""
            value={"Matt Murillo"}
          />
          <MNKeyValuePair
            keyText="Date of Birth"
            className=""
            value={"16-JUN-1985"}
          />
          <div className="mn-flex row">
            <MNKeyValuePair
              keyText="Purchase Date"
              className=""
              value={"08-SEP-2025"}
            />
            {/* Optional */}
            <MNKeyValuePair
              keyText="Expiry Date"
              className=""
              value={"No Expiration"}
            />
          </div>
          {/* Optional */}
          <div className="mn-flex row">
            <MNKeyValuePair
              keyText="Coverage Start Date"
              className=""
              value={"08-SEP-2025"}
            />
            <MNKeyValuePair
              keyText="Coverage End Date"
              className=""
              value={"08-SEP-2026"}
            />
          </div>
          <MNKeyValuePair
            keyText="Authorized Representative Code"
            className=""
            value={"7688hj"}
          />
        </div>
      </div>
    </MNPanel>
  );
};

export default PurchaseDetails;

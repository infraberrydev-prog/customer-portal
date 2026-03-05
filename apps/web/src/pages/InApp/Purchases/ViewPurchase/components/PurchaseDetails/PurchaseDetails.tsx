import MNImage from "components/MNImage/MNImage";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MNPanel from "components/MNPanel/MNPanel";
import MNStatusBadge from "components/MNStatusBadge/MNStatusBadge";
import { PurchaseDetailResponse } from "types/Purchases/purchase";
import { useBreakpoint } from "utils/global";

import NoPurchasedProductImg from "assets/no-purchased-product.png";
import "./PurchaseDetails.scss";

type Props = {
  data: PurchaseDetailResponse;
};

const PurchaseDetails = ({ data }: Props) => {
  const breakpoint = useBreakpoint();

  return (
    <MNPanel className="purchase-main-details">
      <div className="product-card">
        <MNImage
          src={data?.imageUrl}
          fallbackSrc={NoPurchasedProductImg}
          height={"auto"}
        />
      </div>

      <div className="purchase-details">
        <div className="purchase-details__header">
          {data?.productName && <h1>{data.productName}</h1>}
          {data?.status && <MNStatusBadge status={data.status} />}
        </div>

        <div className="purchase-details__body">
          <div className={`mn-flex card-number-product-code ${breakpoint}`}>
            {data?.cardNumber && (
              <MNKeyValuePair
                keyText="Card Number"
                className=""
                value={data.cardNumber}
              />
            )}
            <MNKeyValuePair
              keyText="Product Code"
              className=""
              value={data?.productCode ?? data?.voucherCode}
            />
          </div>
          <div className={`mn-flex row ${breakpoint}`}>
            <MNKeyValuePair
              keyText="Full Name"
              className=""
              value={data?.fullName}
            />
            <MNKeyValuePair
              keyText="Date of Birth"
              className=""
              value={data?.dateOfBirth}
            />
          </div>
          <div className={`mn-flex row ${breakpoint}`}>
            <MNKeyValuePair
              keyText="Purchase Date"
              className=""
              value={data?.purchaseDate}
            />
            {data?.expiry && (
              <MNKeyValuePair
                keyText="Expiry Date"
                className=""
                value={"No Expiration"}
              />
            )}
          </div>
          {data?.coverageStartDate && data?.coverageEndDate && (
            <div className={`mn-flex row ${breakpoint}`}>
              {data?.coverageStartDate && (
                <MNKeyValuePair
                  keyText="Coverage Start Date"
                  className=""
                  value={data.coverageStartDate}
                />
              )}
              {data?.coverageEndDate && (
                <MNKeyValuePair
                  keyText="Coverage End Date"
                  className=""
                  value={data.coverageEndDate}
                />
              )}
            </div>
          )}
          <MNKeyValuePair
            keyText="Authorized Representative Code"
            className=""
            value={data?.repCode}
          />
        </div>
      </div>
    </MNPanel>
  );
};

export default PurchaseDetails;

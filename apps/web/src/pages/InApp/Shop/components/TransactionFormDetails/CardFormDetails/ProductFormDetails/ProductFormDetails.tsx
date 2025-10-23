import { IonImg, IonLabel } from "@ionic/react";
import dayjs from "dayjs";
import { shallow } from "zustand/shallow";

import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { formatCurrency } from "utils/lib/common";

import ReferenceNumber from "../../../ReferenceNumber/ReferenceNumber";
import { useTransactionFormStore } from "../../transactionFormStore";
import CardFormDetails from "../CardFormDetails";

import "./ProductFormDetails.scss";

const ProductFormDetails = () => {
  const [order] = useTransactionFormStore((store) => [store.order], shallow);

  const renderOrderDate = () => {
    const valueKeyPair = {
      key: order.status === "Completed" ? "Date Completed:" : "Date Cancelled:",
      value:
        order.status === "Completed" && order.dateCompleted
          ? order.dateCompleted
          : order.status === "Cancelled" && order.dateCancelled
          ? order.dateCancelled
          : "",
    };

    if (!valueKeyPair.value) {
      return <></>;
    }

    return (
      <MNKeyValuePair
        keyText={valueKeyPair.key}
        className="no-ellipsis horizontal"
        value={dayjs(valueKeyPair.value).format("DD-MMM-YYYY").toUpperCase()}
      />
    );
  };

  return (
    <CardFormDetails className="product-form-details">
      <div className="mn-flex column gap-8">
        <ReferenceNumber
          refNo={order.refNo}
          orderType={order.type}
          customClass="mn-font-lg bold mn-ellipsis"
        />
        <div
          className={`mn-status-container ${order.status.toLowerCase()} small`}
        >
          {order.status}
        </div>
      </div>

      <div className="mn-flex column gap-8">
        <MNKeyValuePair
          keyText="Order Type:"
          className="no-ellipsis horizontal"
          value={order.type === 0 ? "Referral" : "Gift"}
        />
        {renderOrderDate()}
      </div>

      <div className="mn-flex column gap-8">
        <IonLabel className="mn-text no-weight-16 bold">{order.brand}</IonLabel>
        {order.products.map((product, index) => {
          return (
            <div className="mn-flex row gap-12" key={index}>
              <IonImg className="product-img" src={product.image} />

              <div className="mn-flex column gap-16 mn-ellipsis">
                <IonLabel className="mn-text no-weight-14 mn-ellipsis">
                  {product.label}
                </IonLabel>

                <div className="mn-flex column gap-4">
                  <div className="mn-flex row gap-4 mn-ellipsis">
                    <IonLabel className="mn-text no-weight-14 bold highlight mn-ellipsis">
                      {formatCurrency(product.amount, false, true)}
                    </IonLabel>
                  </div>

                  <MNKeyValuePair
                    keyText="Qty:"
                    className="no-ellipsis horizontal small"
                    value={product.qty.toString()}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mn-divider"></div>

      <div className="mn-flex row gap-8 between">
        <IonLabel className="mn-text no-weight-14 bold">
          {`Total ${order.products.length} item(s)`}
        </IonLabel>
        <IonLabel className="mn-text no-weight-14 bold highlight">
          {formatCurrency(order.total, false, true)}
        </IonLabel>
      </div>
    </CardFormDetails>
  );
};

export default ProductFormDetails;

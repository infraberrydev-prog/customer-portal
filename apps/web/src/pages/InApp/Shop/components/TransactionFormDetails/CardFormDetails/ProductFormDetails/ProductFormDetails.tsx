import { useState } from "react";

import { IonImg, IonLabel } from "@ionic/react";
import dayjs from "dayjs";
import { shallow } from "zustand/shallow";

import { MNButton } from "components/MNButton/MNButton";
import MNInputStepper from "components/MNInputStepper/MNInputStepper";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { formatCurrency } from "utils/lib/common";

import ReferenceNumber from "../../../ReferenceNumber/ReferenceNumber";
import { useTransactionFormStore } from "../../transactionFormStore";
import CardFormDetails from "../CardFormDetails";

import "./ProductFormDetails.scss";

import { TrashIcon } from "assets/index";
import { useMNDialogStore } from "components/MNDialog/store";
import RemoveItemDialog from "pages/InApp/Shop/Bag/RemoveItemDialog/RemoveItemDialog";
import { showToast } from "components/MNToastMessage/MNToastMessage";

const ProductFormDetails = () => {
  const [order, mode] = useTransactionFormStore(
    (store) => [store.order, store.mode],
    shallow
  );
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const { showDialog, hideDialog } = useMNDialogStore();

  const isEditMode = mode === "edit";

  const handleQuantityChange = (id: number, newValue: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: newValue,
    }));
  };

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
        {!isEditMode ? (
          <ReferenceNumber
            refNo={order.refNo}
            orderType={order.type}
            customClass="mn-font-lg bold"
          />
        ) : (
          <IonLabel className="mn-font-lg bold">Transaction Details</IonLabel>
        )}
        {!isEditMode && (
          <div
            className={`mn-status-container ${order.status.toLowerCase()} small`}
          >
            {order.status}
          </div>
        )}
      </div>

      {!isEditMode && (
        <div className="mn-flex column gap-8">
          <MNKeyValuePair
            keyText="Order Type:"
            className="no-ellipsis horizontal"
            value={order.type === 0 ? "Referral" : "Gift"}
          />
          {renderOrderDate()}
        </div>
      )}
      <div className="mn-flex column gap-16">
        <IonLabel className="mn-text no-weight-16 bold">{order.brand}</IonLabel>
        {order.products.map((product, index) => {
          return (
            <div className="mn-flex row gap-12" key={index}>
              <IonImg className="product-img" src={product.image} />

              <div className="mn-flex column gap-16 mn-ellipsis w-full">
                <IonLabel className="mn-text no-weight-14 mn-ellipsis">
                  {product.label}
                </IonLabel>

                <div
                  className={`mn-flex ${
                    isEditMode ? "row wrap between" : "column"
                  } gap-4 w-full`}
                >
                  <div className="mn-flex row gap-4 mn-ellipsis">
                    <IonLabel className="mn-text no-weight-14 bold highlight mn-ellipsis">
                      {formatCurrency(product.amount)}
                    </IonLabel>
                  </div>

                  {!isEditMode && (
                    <MNKeyValuePair
                      keyText="Qty:"
                      className="no-ellipsis horizontal small"
                      value={product.qty.toString()}
                    />
                  )}

                  {isEditMode && (
                    <div className="mn-flex row gap-16 wrap">
                      <MNInputStepper
                        key={index}
                        value={quantities[index] ?? 1}
                        onChange={(val) => handleQuantityChange(index, val)}
                      />

                      <MNButton
                        className="delete-btn ion-no-padding ion-no-margin"
                        color="medium"
                        fill="clear"
                        // TODO:
                        onClick={() => {
                          showDialog({
                            hideCloseBtn: true,
                            dialogComponent: (
                              <RemoveItemDialog
                                onConfirm={() => {
                                  // TODO: Need API integration
                                  // TODO: Should reflect the changes in the component
                                  console.log("Removed");

                                  showToast("success", {
                                    message: "Item/s successfully removed.",
                                    hideIcon: true,
                                  });
                                  hideDialog();
                                }}
                              />
                            ),
                          });
                        }}
                      >
                        <TrashIcon />
                      </MNButton>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mn-divider"></div>

      <div className="mn-flex row gap-8 between total-amt">
        <IonLabel className="mn-text no-weight-14 bold">
          {`Total ${order.products.length} item(s)`}
        </IonLabel>
        <IonLabel className="mn-text no-weight-14 bold highlight">
          {formatCurrency(order.total)}
        </IonLabel>
      </div>
    </CardFormDetails>
  );
};

export default ProductFormDetails;

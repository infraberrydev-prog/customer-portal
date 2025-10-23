import { IonIcon, IonImg, IonLabel, IonSpinner } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { warningOutline } from "ionicons/icons";
import { isEmpty } from "lodash";

import MNBannerInfo from "components/MNBannerInfo/MNBannerInfo";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { getOrderData, QUERY_KEY } from "services/shop/order";
import { useBreakpoint } from "utils/global";
import { formatCurrency } from "utils/lib/common";

import ReferenceNumber from "../ReferenceNumber/ReferenceNumber";
import CancelConfirmationDialog from "./CancelConfirmationDialog/CancelConfirmationDialog";

import qrphImg from "assets/qrph.png";
import "./TransactionFormDetails.scss";
import { Order } from "types/Shop/order";
import { showToast } from "components/MNToastMessage/MNToastMessage";

export type Mode = "edit" | "view";

interface TransactionFormDetailsProps {
  refNo: number;
  // mode: Mode; // TODO: To handle form later in Process Referrals module
}

/**
 * This component displays order form or details.
 * It is named "Transaction" to align with the screen header, which is labeled "Transaction Details".
 */
const TransactionFormDetails = ({
  refNo,
}: // mode, // TODO: To handle form later in Process Referrals module
TransactionFormDetailsProps) => {
  const breakpoint = useBreakpoint();
  const { showDialog, hideDialog } = useMNDialogStore();

  const {
    isLoading,
    isRefetching,
    data: order,
  } = useQuery({
    queryKey: [QUERY_KEY.getOrderData, refNo],
    queryFn: () => getOrderData({ refNo }),
  });

  const isDataLoaded = !isLoading && !isRefetching;

  // JSX
  const renderOrderDate = (order: Order) => {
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
    <div className="transaction-form-details-container">
      {isDataLoaded && !isEmpty(order) ? (
        <div
          className={`transaction-form-details-container__contents ${breakpoint}`}
        >
          {order.status === "Pending" && (
            <MNBannerInfo
              icon={<IonIcon src={warningOutline} className="banner-icon" />}
              message={
                <>
                  You haven’t completed the checkout process for this item/s.
                  Order will close in{" "}
                  <span className="timer">{order.timer}</span>
                </>
              }
              status="warning"
            />
          )}

          <div className="transaction-form-details-container__details">
            <div className="mn-flex column gap-8">
              <ReferenceNumber
                refNo={refNo}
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
              {renderOrderDate(order)}
            </div>

            <div className="mn-flex column gap-8">
              <IonLabel className="mn-text no-weight-16 bold">
                {order.brand}
              </IonLabel>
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
          </div>

          <div className="transaction-form-details-container__details recipient">
            <IonLabel className="mn-text no-weight-16 bold">
              Recipient Details
            </IonLabel>

            <MNKeyValuePair
              keyText="Recipient Full Name"
              className="no-ellipsis"
              value={order.recipientName}
            />

            <MNKeyValuePair
              keyText="Recipient Email Address"
              className="no-ellipsis"
              value={order.recipientEmail}
            />

            {order.messageToRecipient && (
              <MNKeyValuePair
                keyText="Message to recipient"
                className="no-ellipsis"
                value={order.messageToRecipient}
              />
            )}

            <IonLabel className="mn-text no-weight-16 bold">
              Billing Information
            </IonLabel>

            <div className="mn-flex column gap-8">
              <MNKeyValuePair
                keyText="Name"
                className="no-ellipsis"
                value={order.billingInfoName}
              />

              <MNKeyValuePair
                keyText="Address"
                className="no-ellipsis"
                value={order.billingInfoAddress}
              />
            </div>
          </div>

          {order.status === "Pending" && (
            <div
              className={`transaction-form-details-container__footer ${breakpoint}`}
            >
              <div className="mn-flex row end item-center gap-8 wrap no-shrink">
                <div className="mn-flex row end item-center gap-8">
                  <IonLabel className="mn-text no-weight-16 medium">
                    Total:
                  </IonLabel>
                  <IonLabel className="mn-text no-weight-16 bold highlight">
                    {formatCurrency(order.total, false, true)}
                  </IonLabel>
                </div>

                <div className="mn-flex row end item-center gap-8">
                  <MNButton
                    size="small"
                    fill="outline"
                    className="primary w-auto"
                    onClick={() => {
                      showDialog({
                        hideCloseBtn: true,
                        dialogComponent: (
                          <CancelConfirmationDialog
                            onConfirm={() => {
                              // TODO: Need API integration
                              // TODO: Should reflect the changes in the component
                              console.log("Cancelled");

                              showToast("success", {
                                message: "Referral successfully cancelled",
                                hideIcon: true,
                              });
                              hideDialog();
                              // TODO: Change implementation to scroll during API integration
                              window.scrollTo({
                                top: 0,
                                left: 0,
                                behavior: "smooth",
                              });
                            }}
                          />
                        ),
                      });
                    }}
                  >
                    <IonLabel className="next-text">Cancel</IonLabel>
                  </MNButton>
                  <MNButton size="small" color="primary w-auto">
                    <IonLabel className="previous-text">Continue</IonLabel>
                  </MNButton>
                </div>
              </div>

              <div className="mn-flex row item-center gap-16">
                <IonImg src={qrphImg} />
                <IonLabel className="mn-key-text info">
                  A QR code will be generated. Open your bank or e-wallet app,
                  scan the code, and complete your payment.
                </IonLabel>
              </div>
            </div>
          )}
        </div>
      ) : !isDataLoaded ? (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      ) : (
        <p>No data</p>
      )}
    </div>
  );
};

export default TransactionFormDetails;

import { IonLabel } from "@ionic/react";
import { UseFormHandleSubmit } from "react-hook-form";
import { shallow } from "zustand/shallow";

import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import ROUTES_URL from "routes/constants/routes";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { formatCurrency } from "utils/lib/common";

import CancelConfirmationDialog from "../CancelConfirmationDialog/CancelConfirmationDialog";
import { TransactionForm } from "../form";
import { useTransactionFormStore } from "../transactionFormStore";

import "./ActionBar.scss";
import { useAuthStore } from "stores/global/auth";
import { createOrder } from "services/shop/order";
import { useFormsStore } from "stores/global/forms";
import { useMutation } from "@tanstack/react-query";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { CreateOrderRequest, CreateOrderResponse } from "types/Shop/order";
import { updateProductQuantity } from "services/shop/bag";
import { UpdateProductQuantityParams } from "types/Shop/bag";
import { cancelTransaction } from "services/shop/history";
import { queryClient } from "routes/RouterQuery";

interface ActionBarProps {
  id?: number;
  onSubmit?: UseFormHandleSubmit<TransactionForm>;
  isFormValid?: boolean;
  getValues?: () => TransactionForm;
}

const ActionBar = ({
  id,
  onSubmit,
  isFormValid,
  getValues,
}: ActionBarProps) => {
  const { authUser } = useAuthStore();
  const { setFormLoading } = useFormsStore();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const [
    order,
    totalAmount,
    setMode,
    mode,
    orderCatalog,
    quantities,
    paymentDetails,
    setFormFields,
    cleanUpStore,
  ] = useTransactionFormStore(
    (store) => [
      store.order,
      store.totalAmount,
      store.setMode,
      store.mode,
      store.orderCatalog,
      store.quantities,
      store.paymentDetails,
      store.setFormFields,
      store.cleanUpStore,
    ],
    shallow
  );
  const breakpoint = useBreakpoint();

  const isSummary = mode === "summary";
  const isView = mode === "view";
  const paymentData = paymentDetails?.data[0];
  const paymentDataDetails = paymentData?.payments[0];

  const updateQuantityMutation = useMutation({
    mutationFn: (payload: UpdateProductQuantityParams) =>
      updateProductQuantity(payload),
    onError: () => {
      setFormLoading(false);
    },
  });

  const updateAllQuantities = async () => {
    if (!orderCatalog?.catalogs) return;

    for (const catalog of orderCatalog.catalogs) {
      for (const product of catalog.items) {
        const qty = quantities[product.id] ?? product.quantity;

        const payload: UpdateProductQuantityParams = {
          member_external_id: authUser?.profile?.id || "",
          catalog_product_id: product.catalog_product_id,
          quantity: qty,
        };

        try {
          await updateQuantityMutation.mutateAsync(payload);
        } catch (err) {
          console.error("Failed to update quantity", err);
          continue;
        }
      }
    }
  };

  const navigateToCheckout = (
    amount: number | undefined | null,
    referenceNumber: string | undefined | null
    // TODO: Uncomment once the QRPH has finalized
    // qrCode: string | undefined | null
  ) => {
    const amountParam = String(amount ?? 0);
    const refParam = referenceNumber || "";
    // TODO: Uncomment once the QRPH has finalized
    // const qrParam = qrCode || "";

    // TODO: Uncomment once the QRPH has finalized
    // const url = `${ROUTES_URL.shop.checkout}?amount=${encodeURIComponent(
    //   amountParam
    // )}&ref=${encodeURIComponent(refParam)}&qr=${encodeURIComponent(qrParam)}`;

    // TODO: Remove once the QRPH has finalized
    // Instead of qr, set catalog's payor code in order to display only the bank details of metro dental for metro dental products only
    const catalog =
      (isSummary
        ? orderCatalog?.catalogs?.[0]?.catalog_name
        : order?.catalog) ?? "";
    const url = `${ROUTES_URL.shop.checkout}?amount=${encodeURIComponent(
      amountParam
    )}&ref=${encodeURIComponent(refParam)}&catalog=${encodeURIComponent(
      catalog
    )}`;

    cleanUpStore();
    goTo(url);
  };

  const createOrderMutation = useMutation<
    CreateOrderResponse,
    Error,
    CreateOrderRequest
  >({
    mutationFn: createOrder,
    onSuccess: (data) => {
      type SbcQrResponse = {
        qrcode?: string;
      };
      type ExtendedResponse = CreateOrderResponse & {
        amount?: number;
        sbc_qr_response?: SbcQrResponse;
      };
      const response = data as ExtendedResponse;
      const responseAmount =
        typeof response.amount === "number" ? response.amount : totalAmount;
      navigateToCheckout(
        responseAmount,
        response.reference_number
        // TODO: Uncomment once the QRPH has finalized
        // response.sbc_qr_response?.qrcode
      );
    },
    onSettled: () => {
      setFormLoading(false);
    },
  });

  const cancelTransactionMutation = useMutation({
    mutationFn: ({ id }: { id: number }) => cancelTransaction({ id }),
    onSuccess: () => {
      showToast("success", {
        message: "Referral successfully cancelled",
        hideIcon: true,
      });
      hideDialog();
      queryClient.invalidateQueries({
        queryKey: ["historyDetail", order.referenceNumber],
      });
    },
    onSettled: () => {
      setFormLoading(false);
    },
  });

  useMNDisplayError({
    isError:
      createOrderMutation.isError ||
      updateQuantityMutation.isError ||
      cancelTransactionMutation.isError,

    error:
      createOrderMutation.error ||
      updateQuantityMutation.error ||
      cancelTransactionMutation.error,
  });

  const submitCallback = async (data: TransactionForm) => {
    setFormLoading(true);
    await updateAllQuantities();
    const payload = {
      memberExternalId: authUser?.profile?.id || "",
      statusId: 1, // 1 for pending
      orderTypeId: data.checkGift === false ? 1 : 2, // 1 for referral, 2 for gift
      catalogId: id ?? 0,
      isGift: data.checkGift,
      message: data.messageToRecipient || null,
      recipientEmail: data.emailAddress,
      recipientName: data.fullName,
      recipientFullAddress: data.billingInfoAddress,
      billingName: data.billingInfoName,
      billingEmail: data.billingInfoEmailAddress,
      billingFullAddress: data.billingInfoAddress,
      createdBy: authUser?.profile?.id || "",
    };

    createOrderMutation.mutate(payload);
  };

  const handleProceed = () => {
    if (getValues) {
      const values = getValues();
      setFormFields(values);
    }
    setMode("summary");
  };

  const handlePendingContinue = () => {
    if (!onSubmit) return;
    onSubmit(submitCallback)();
  };

  const handlePendingContinuePayment = () => {
    navigateToCheckout(
      paymentDataDetails?.amount,
      paymentData?.reference_number
      // TODO: Uncomment once the QRPH has finalized
      // paymentDataDetails?.qrcode
    );
  };

  return (
    <div className={`transaction-action-bar ${breakpoint}`}>
      <div className="mn-flex row end item-center gap-8 wrap no-shrink">
        <div className="mn-flex row end item-center gap-8">
          <IonLabel className="mn-text no-weight-16 medium">Total:</IonLabel>
          <IonLabel className="mn-text no-weight-16 bold highlight">
            {formatCurrency(
              isView ? order?.totalPrice?.toString() : totalAmount.toString()
            )}
          </IonLabel>
        </div>

        <div className="mn-flex row end item-center gap-8">
          {order.status === "Pending" && isView ? (
            <>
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
                          setFormLoading(true);
                          if (order.transactionID) {
                            cancelTransactionMutation.mutate({
                              id: order.transactionID,
                            });
                          }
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
              <MNButton
                size="small"
                color="primary w-auto"
                onClick={handlePendingContinuePayment}
              >
                <IonLabel className="previous-text">Continue</IonLabel>
              </MNButton>
            </>
          ) : (
            onSubmit &&
            (isSummary ? (
              <MNButton
                size="small"
                color="primary w-auto"
                onClick={handlePendingContinue}
                isFormComponent
              >
                <IonLabel className="previous-text">Continue</IonLabel>
              </MNButton>
            ) : (
              <MNButton
                size="small"
                color="primary w-auto"
                disabled={!isFormValid}
                onClick={onSubmit(handleProceed)}
              >
                <IonLabel className="previous-text">Proceed</IonLabel>
              </MNButton>
            ))
          )}
        </div>
      </div>

      {/* TODO: Uncomment once the QRPH has finalized */}
      {/* <div className="mn-flex row item-center gap-16">
        <IonImg src={qrphImg} />
        <IonLabel className={`mn-key-text info ${breakpoint}`}>
          A QR code will be generated. Open your bank or e-wallet app, scan the
          code, and complete your payment.
        </IonLabel>
      </div> */}
    </div>
  );
};

export default ActionBar;

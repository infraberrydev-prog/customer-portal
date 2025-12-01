import { useEffect, useRef } from "react";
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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteOrder, QUERY_KEY } from "services/shop/order";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { UpdateProductQuantityParams } from "types/Shop/bag";
import { updateProductQuantity } from "services/shop/bag";
import { debounce } from "lodash";
import { DisplayProduct } from "types/Shop/order";
import { useFormsStore } from "stores/global/forms";
import { useBreakpoint } from "utils/global";
import NoProductImg from "assets/no-product.png";

const ProductFormDetails = () => {
  const [
    setTotalAmount,
    order,
    orderCatalog,
    mode,
    quantities,
    updateQuantity,
  ] = useTransactionFormStore(
    (store) => [
      store.setTotalAmount,
      store.order,
      store.orderCatalog,
      store.mode,
      store.quantities,
      store.updateQuantity,
    ],
    shallow
  );

  const brand = orderCatalog.catalogs?.[0];
  const products = brand?.items ?? [];
  const quantitiesRef = useRef<Record<number, number>>(quantities);
  const prevProductQuantitiesRef = useRef<Record<number, number>>({});

  const { authUser } = useAuthStore();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const { setFormLoading } = useFormsStore();
  const queryClient = useQueryClient();
  const breakpoint = useBreakpoint();

  const isEditMode = mode === "edit";
  const isView = mode === "view";
  const isSummary = mode === "summary";

  const deleteMutation = useMutation({
    mutationFn: deleteOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.getOrderData],
      });
      showToast("success", {
        message:
          products.length > 1
            ? "Item/s successfully removed."
            : "Bag successfully cleared.",
        hideIcon: true,
      });
      hideDialog();
    },
    onSettled: () => {
      setFormLoading(false);
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: (payload: UpdateProductQuantityParams) =>
      updateProductQuantity(payload),
  });

  const updateAllQuantities = async () => {
    if (!orderCatalog?.catalogs) return;

    for (const catalog of orderCatalog.catalogs) {
      for (const product of catalog.items) {
        const qty = quantitiesRef.current[product.id] ?? product.quantity;
        const payload: UpdateProductQuantityParams = {
          member_external_id: authUser?.profile?.id || "",
          catalog_product_id: product.catalog_product_id,
          quantity: qty,
        };

        try {
          await updateQuantityMutation.mutateAsync(payload);
        } catch (err) {
          console.error("Failed to update quantity", err);
          return;
        }
      }
    }
  };

  useMNDisplayError({
    error: deleteMutation.error || updateQuantityMutation.error,
    isError: deleteMutation.isError || updateQuantityMutation.isError,
    showUnexpectedErrorMessage: true,
  });

  const handleQuantityChange = (
    id: number,
    newValue: number,
    catalogId: number
  ) => {
    updateQuantity(id, newValue, catalogId);
  };

  const computeTotalAmount = () => {
    return products?.reduce((sum, product) => {
      const qty = quantities[product.id] ?? product.quantity;
      const price = product.unit_price;
      return sum + qty * price;
    }, 0);
  };

  const totalAmount = computeTotalAmount()?.toString();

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

  const getDisplayQuantity = (productId: number, productQuantity: number) => {
    const currentQty = quantities[productId];
    return currentQty !== undefined ? currentQty : productQuantity;
  };

  const displayProducts: DisplayProduct[] = isView
    ? (order.productList ?? []).map((p, index) => ({
        id: index,
        name: p.name,
        imageUrl: p.imageUrl,
        unitPrice: p.amount,
        quantity: p.quantity,
      }))
    : products.map((p) => ({
        id: p.id,
        name: p.product_name,
        imageUrl: p.product_image_url,
        unitPrice: p.unit_price,
        quantity: p.quantity,
      }));

  const totalQuantity = displayProducts.reduce((sum, product) => {
    const qty = quantities[product.id] ?? product.quantity;
    return sum + qty;
  }, 0);

  useEffect(() => {
    const currentQuantities = products.reduce((acc, product) => {
      acc[product.id] = product.quantity;
      return acc;
    }, {} as Record<number, number>);

    Object.entries(currentQuantities).forEach(([idStr, newQty]) => {
      const id = Number(idStr);
      const prevQty = prevProductQuantitiesRef.current[id];
      const editedQty = quantities[id];

      // If previous API qty exists, API qty changed, and user-edited qty differs, reset it
      if (prevQty !== undefined && prevQty !== newQty && editedQty !== newQty) {
        updateQuantity(id, newQty, brand?.catalog_id);
      }
    });

    // Save current API quantities for next comparison
    prevProductQuantitiesRef.current = currentQuantities;
  }, [products, quantities, updateQuantity, brand?.catalog_id]);

  useEffect(() => {
    setTotalAmount(computeTotalAmount());
  }, [quantities]);

  useEffect(() => {
    quantitiesRef.current = quantities;
  }, [quantities]);

  useEffect(() => {
    const debouncedUpdate = debounce(() => {
      updateAllQuantities();
    }, 1000); // wait 1s after last quantity change

    debouncedUpdate();

    return () => {
      debouncedUpdate.cancel();
    };
  }, [quantities]);

  return (
    <CardFormDetails className="product-form-details">
      <div className="mn-flex column gap-8">
        {isView ? (
          <ReferenceNumber
            refNo={order?.referenceNumber?.toString()}
            orderType={order.isGift ? 2 : 1}
            customClass={`${
              breakpoint !== "mobile" ? "mn-font-lg" : "mn-font-custom-mobile"
            } bold`}
          />
        ) : (
          <IonLabel className="mn-font-lg bold">
            {isSummary ? "Review Summary" : "Transaction Details"}
          </IonLabel>
        )}
        {isView && (
          <div
            className={`mn-status-container ${order?.status?.toLowerCase()} small`}
          >
            {order.status}
          </div>
        )}
      </div>

      {isView && (
        <div className="mn-flex column gap-8">
          <MNKeyValuePair
            keyText="Order Type:"
            className="no-ellipsis horizontal"
            value={order.isGift ? "Gift" : "Referral"}
          />
          {renderOrderDate()}
        </div>
      )}

      <div className="mn-flex column gap-16">
        <IonLabel className="mn-text no-weight-16 bold">
          {isView ? order.catalog : brand?.catalog_name}
        </IonLabel>
        {displayProducts.map((product) => (
          <div className="mn-flex row gap-12" key={product.id}>
            <IonImg
              className="product-img"
              src={product.imageUrl ? product.imageUrl : NoProductImg}
            />

            <div className="mn-flex column gap-16 mn-ellipsis w-full">
              <IonLabel className="mn-text no-weight-14 mn-ellipsis">
                {product.name}
              </IonLabel>

              <div
                className={`mn-flex ${
                  isEditMode ? "row wrap between" : "column"
                } gap-4 w-full`}
              >
                <div className="mn-flex row gap-4 mn-ellipsis">
                  <IonLabel className="mn-text no-weight-14 bold highlight mn-ellipsis">
                    {formatCurrency(product.unitPrice.toString())}
                  </IonLabel>
                </div>

                {!isEditMode && (
                  <MNKeyValuePair
                    keyText="Qty:"
                    className="no-ellipsis horizontal small"
                    value={
                      isView
                        ? product.quantity.toString()
                        : getDisplayQuantity(
                            product.id,
                            product.quantity
                          )?.toString()
                    }
                  />
                )}

                {isEditMode && (
                  <div className="mn-flex row gap-16 wrap">
                    <MNInputStepper
                      key={product.id}
                      value={getDisplayQuantity(product.id, product.quantity)}
                      onChange={(val) =>
                        handleQuantityChange(product.id, val, brand?.catalog_id)
                      }
                    />

                    <MNButton
                      className="delete-btn ion-no-padding ion-no-margin"
                      color="medium"
                      fill="clear"
                      onClick={() => {
                        showDialog({
                          hideCloseBtn: true,
                          dialogComponent: (
                            <RemoveItemDialog
                              onConfirm={async () => {
                                setFormLoading(true);
                                await deleteMutation.mutateAsync({
                                  id: product.id,
                                  deletedBy:
                                    authUser?.profile?.personal?.email || "",
                                });
                                displayProducts.length === 1 &&
                                  goTo(
                                    ROUTES_URL.shop.viewBrand.replace(
                                      ":id",
                                      brand?.catalog_id?.toString()
                                    )
                                  );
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
        ))}
      </div>

      <div className="mn-divider"></div>

      <div className="mn-flex row gap-8 between total-amt">
        <IonLabel className="mn-text no-weight-14 bold">
          {`Total ${
            isView ? order.totalNumberOfProducts : totalQuantity
          } item(s)`}
        </IonLabel>
        <IonLabel className="mn-text no-weight-14 bold highlight">
          {formatCurrency(isView ? order?.totalPrice?.toString() : totalAmount)}
        </IonLabel>
      </div>
    </CardFormDetails>
  );
};

export default ProductFormDetails;

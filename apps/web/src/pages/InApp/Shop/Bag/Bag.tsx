import "./Bag.scss";
import { useEffect, useState } from "react";
import { IonSpinner } from "@ionic/react";
import { ArrowRight, NoBagItems, SmallBag } from "assets/index";
import { FormProvider, useForm } from "react-hook-form";
import { useRef } from "react";
import { isEmpty } from "lodash";
import { getViewBag, removeBrandFromBag } from "services/shop/bag";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useAuthStore } from "stores/global/auth";
import { useFormsStore } from "stores/global/forms";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useTransactionFormStore } from "../components/TransactionFormDetails/transactionFormStore";
import {
  BagItemsChkBox,
  ViewBagResponse,
  RemoveBrandRequest,
} from "types/Shop/bag";
import { MNButton } from "components/MNButton/MNButton";
import {
  MNFormCheckboxProps,
  MNFormCheckbox,
} from "components/forms/MNFormCheckbox/MNFormCheckbox";
import ROUTES_URL from "routes/constants/routes";
import MNBackButton from "components/MNBackButton/MNBackButton";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import RemoveItemDialog from "./RemoveItemDialog/RemoveItemDialog";

const Bag = () => {
  const { authUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { setFormLoading } = useFormsStore();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { totalQuantities, cleanUpStore } = useTransactionFormStore();
  const { validSubDomain, hostNamePrefix } = useSubdomainValidator();

  const [isManage, setIsManage] = useState<boolean>(false);
  const queryClient = useQueryClient();
  const isUpdating = useRef(false);

  const memberExternalId = authUser?.profile?.id || "";

  const addItem: MNFormCheckboxProps = {
    label: "",
    name: "addItem",
    className: "share-info-consent-chkbox ion-no-padding ion-no-margin",
  };

  const useFormMethods = useForm<BagItemsChkBox>({
    reValidateMode: "onChange",
    mode: "all",
  });
  const { setValue, watch } = useFormMethods;
  const formValues = watch();

  const handleHeaderButtonClick = () => {
    if (isManage) {
      setIsManage(false);
      setValue("selectAll", false);
      bagItemList.forEach((_, index) => {
        resetCheckbox(index);
      });
    } else {
      setIsManage(true);
    }
  };

  const { data: viewBagResponse, isFetching } = useQuery<ViewBagResponse>({
    queryKey: ["GET_VIEW_BAG", memberExternalId],
    queryFn: () =>
      getViewBag({
        member_external_id: memberExternalId,
        active_only: true,
        urlHostnameOrigin: validSubDomain ? hostNamePrefix : null, 
      }),
    retry: 0,
    refetchOnWindowFocus: false,
  });

  const bagItemList = viewBagResponse?.catalogs || [];
  const anySelected = bagItemList.some((_, index) =>
    Boolean(formValues?.[`addItem_${index}`])
  );
  const isRemoveDisabled = !anySelected;

  useEffect(() => {
    if (!viewBagResponse) return;

    const store = useTransactionFormStore.getState();

    const newQuantities: Record<number, number> = { ...store.quantities };
    const newTotalQuantities: Record<number, number> = {};

    viewBagResponse.catalogs.forEach((catalog) => {
      let total = 0;
      catalog.items.forEach((product) => {
        // Use existing quantity in store if exists, otherwise API value
        const qty = newQuantities[product.id] ?? product.quantity;
        newQuantities[product.id] = qty;
        total += qty;
      });
      newTotalQuantities[catalog.catalog_id] = total;
    });

    useTransactionFormStore.setState({
      quantities: newQuantities,
      totalQuantities: newTotalQuantities,
    });
  }, [viewBagResponse]);

  useEffect(() => {
    const subscription = watch((values, { name }) => {
      if (!bagItemList) return;
      if (isUpdating.current) return;

      if (name === "selectAll") {
        const checked = Boolean(values.selectAll);
        isUpdating.current = true;
        bagItemList.forEach((_, index) => {
          setValue(`addItem_${index}`, checked);
        });
        isUpdating.current = false;
        return;
      }

      if (name?.startsWith("addItem_")) {
        const allChecked = bagItemList.every(
          (_, index) => values[`addItem_${index}`]
        );
        if (values.selectAll !== allChecked) {
          isUpdating.current = true;
          setValue("selectAll", allChecked);
          isUpdating.current = false;
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, setValue, bagItemList]);

  const resetCheckbox = (index: number) => {
    setValue(`addItem_${index}`, false, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const removeBrand = useMutation({
    mutationFn: removeBrandFromBag,
    onSuccess: () => {
      setFormLoading(false);
      showToast("success", { message: "Item/s successfully removed." });
      hideDialog();
      setIsManage(false);
      setValue("selectAll", false);
      bagItemList.forEach((_, index) => resetCheckbox(index));
      cleanUpStore();
      queryClient.invalidateQueries({
        queryKey: ["GET_VIEW_BAG", memberExternalId],
      });
    },
  });

  useMNDisplayError({
    error: removeBrand.error,
    isError: removeBrand.error ? true : false,
    callBackFn() {
      hideDialog();
    },
    showUnexpectedErrorMessage: true,
  });

  const handleRemoveItems = () => {
    showDialog({
      dialogComponent: (
        <RemoveItemDialog
          onConfirm={async () => {
            const selectedCatalogIds = bagItemList
              .map((item, index) =>
                formValues[`addItem_${index}`] ? item.catalog_id : null
              )
              .filter((id): id is number => id !== null);

            if (selectedCatalogIds.length === 0) return;

            const payload: RemoveBrandRequest = {
              memberExternalId,
              catalogIds: selectedCatalogIds,
              deletedBy: authUser?.profile.personal.email || "",
            };
            setFormLoading(true);
            await removeBrand.mutateAsync(payload);
          }}
        />
      ),
      hideCloseBtn: true,
    });
  };

  const handleRedirectToTransactionDetails = (id: number) => {
    goTo(ROUTES_URL.shop.transactionDetails.replace(":id", id.toString()));
  };

  return (
    <div className="mn-flex column bag-page">
      <FormProvider {...useFormMethods}>
        <div className="mn-flex column gap-24 bag-page-ctnr">
          <MNBackButton label="Back" />
          <div className="mn-flex column gap-32 bag-page-content">
            <div className="mn-flex row between bag-content-header">
              <div className="bag-label">Bag</div>
              <div className="bag-manage-btn">
                {!isEmpty(bagItemList) && (
                  <MNButton
                    fill="outline"
                    color="primary"
                    size="small"
                    onClick={handleHeaderButtonClick}
                  >
                    {!isManage ? "Manage" : "Cancel"}
                  </MNButton>
                )}
              </div>
            </div>

            <div className="mn-flex column bag-items-ctnr">
              {isFetching ? (
                <div className="mn-flex item-center spinner">
                  <IonSpinner color="primary" />
                </div>
              ) : isEmpty(bagItemList) ? (
                <div className="no-bag-items">
                  <MNNoDataAvailable
                    icon={<NoBagItems />}
                    text="Your bag is empty."
                  />
                </div>
              ) : (
                bagItemList?.map((item, index) => {
                  const displayQty =
                    totalQuantities[item.catalog_id] ?? item.total_quantity;
                  const itemQuantity = displayQty < 10 ? displayQty : "9+";

                  return (
                    <MNButton
                      key={index}
                      className="bag-items"
                      fill="outline"
                      onClick={() =>
                        !isManage
                          ? handleRedirectToTransactionDetails(item.catalog_id)
                          : setValue(
                              `addItem_${index}`,
                              !formValues[`addItem_${index}`]
                            )
                      }
                    >
                      <div className="mn-flex row between gap-32 w-full">
                        <div className="bag-items-left">
                          {isManage && (
                            <div onClick={(e) => e.stopPropagation()}>
                              <MNFormCheckbox
                                {...addItem}
                                name={`addItem_${index}`}
                                className="bag-items-checkbox"
                              />
                            </div>
                          )}
                          <SmallBag />
                          <div className="bag-item-name">
                            {item.catalog_name}
                          </div>
                        </div>

                        <div className="bag-items-right">
                          <div className="bag-item-qty">{itemQuantity}</div>
                          <ArrowRight />
                        </div>
                      </div>
                    </MNButton>
                  );
                })
              )}
            </div>
          </div>
        </div>
        {isManage && !isEmpty(bagItemList) && (
          <div className="mn-flex row between item-center bag-footer">
            <div>
              <MNFormCheckbox
                {...addItem}
                name="selectAll"
                label="Select All"
              />
            </div>
            <div>
              <MNButton onClick={handleRemoveItems} disabled={isRemoveDisabled}>
                Remove
              </MNButton>
            </div>
          </div>
        )}
      </FormProvider>
    </div>
  );
};

export default Bag;

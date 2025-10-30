import MNBackButton from "components/MNBackButton/MNBackButton";
import "./Bag.scss";
import { MNButton } from "components/MNButton/MNButton";
import { ArrowRight, NoBagItems, SmallBag } from "assets/index";
import {
  MNFormCheckboxProps,
  MNFormCheckbox,
} from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { FormProvider, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { useMNDialogStore } from "components/MNDialog/store";
import RemoveItemDialog from "./RemoveItemDialog/RemoveItemDialog";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { isEmpty } from "lodash";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const BAG_ITEMS = [
  { refNo: 1239128631781, name: "Maxicare", quantity: 12 },
  { refNo: 1239128631786, name: "MetroDental", quantity: 1 },
];

interface BagItemsForm {
  refNo: number;
  name: string;
  quantity: number;
}
interface iBagItemsForm {
  selectAll?: boolean;
  [key: string]: boolean | undefined;
}

const Bag = () => {
  const { goTo } = useNavigateAnimation();
  const [isManage, setIsManage] = useState<boolean>(false);
  const [bagItems, setBagItems] = useState<BagItemsForm[]>(() => {
    const saved = localStorage.getItem("bagItems");
    return saved ? JSON.parse(saved) : BAG_ITEMS;
  });
  const addItem: MNFormCheckboxProps = {
    label: "",
    name: "addItem",
    className: "share-info-consent-chkbox ion-no-padding ion-no-margin",
  };
  const { showDialog, hideDialog } = useMNDialogStore();
  const useFormMethods = useForm<iBagItemsForm>({
    reValidateMode: "onChange",
    mode: "all",
  });
  const { setValue, watch } = useFormMethods;
  const formValues = watch();
  const anySelected = bagItems.some((_, index) =>
    Boolean(formValues?.[`addItem_${index}`])
  );
  const isRemoveDisabled = !anySelected;
  const isUpdating = useRef(false);

  const handleHeaderButtonClick = () => {
    if (isManage) {
      setIsManage(false);
      setValue("selectAll", false);
      bagItems.forEach((_, index) => {
        resetCheckbox(index);
      });
    } else {
      setIsManage(true);
    }
  };

  useEffect(() => {
    const subscription = watch((values, { name }) => {
      if (isUpdating.current) return;

      if (name === "selectAll") {
        const checked = Boolean(values.selectAll);
        isUpdating.current = true;
        bagItems.forEach((_, index) => setValue(`addItem_${index}`, checked));
        isUpdating.current = false;
        return;
      }

      if (!name?.startsWith("addItem_")) return;

      const allChecked = bagItems.every(
        (_, index) => values[`addItem_${index}`]
      );
      const selectAll = Boolean(values.selectAll);
      if (allChecked === selectAll) return;

      isUpdating.current = true;
      setValue("selectAll", allChecked);
      isUpdating.current = false;
    });

    return () => subscription.unsubscribe();
  }, [watch, setValue, bagItems]);

  useEffect(() => {
    localStorage.setItem("bagItems", JSON.stringify(bagItems));
  }, [bagItems]); // to remove when API is ready

  const handleRedirectToTransactionDetails = (id: number) => {
    goTo(ROUTES_URL.shop.transactionDetails.replace(":id", id.toString()));
  };

  const handleRemoveItems = () => {
    showDialog({
      dialogComponent: (
        <RemoveItemDialog
          onConfirm={() => {
            const selectedIndexes = bagItems
              .map((_, index) => (formValues[`addItem_${index}`] ? index : -1))
              .filter((i) => i !== -1);

            const updatedItems = bagItems.filter(
              (_, index) => !selectedIndexes.includes(index)
            ); // to update when API is ready

            setBagItems(updatedItems);
            setValue("selectAll", false);
            bagItems.forEach((_, index) => {
              resetCheckbox(index);
            });
            hideDialog();
            setIsManage(false);
            showToast("success", { message: "Item/s successfully removed." });
          }}
        />
      ),
      hideCloseBtn: true,
    });
  };

  const resetCheckbox = (index: number) => {
    setValue(`addItem_${index}`, false, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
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
                {!isEmpty(bagItems) && (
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
              {isEmpty(bagItems) ? (
                <div className="no-bag-items">
                  <MNNoDataAvailable
                    icon={<NoBagItems />}
                    text="Your bag is empty."
                  />
                </div>
              ) : (
                bagItems.map((item, index) => {
                  const itemQuantity =
                    item.quantity < 10 ? item.quantity : "9+";

                  return (
                    <MNButton
                      key={index}
                      className="bag-items"
                      fill="outline"
                      onClick={() =>
                        !isManage
                          ? handleRedirectToTransactionDetails(item.refNo)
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
                          <div className="bag-item-name">{item.name}</div>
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
        {isManage && bagItems.length > 0 && (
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

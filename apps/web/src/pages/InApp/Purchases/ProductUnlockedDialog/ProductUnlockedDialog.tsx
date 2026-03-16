import "./ProductUnlockedDialog.scss";
import { useEffect } from "react";
import { IonSpinner } from "@ionic/react";
import { SuccessStarsIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useMNDialogStore } from "components/MNDialog/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { usePurchasesStore } from "../store";
import { MNButton } from "components/MNButton/MNButton";
import ROUTES_URL from "routes/constants/routes";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";

const ProductUnlockedSuccessDialog = () => {
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const { isLoadingActivation, resetActivationPurchase, activationSuccess } = useLoginStore();
  const { setActivationSources } = useProfileSetupStore();
  const { activatedProductDetails } = usePurchasesStore();

  useEffect(() => {
    return () => {
      setActivationSources(null);
      resetActivationPurchase();
    };
  }, []);

  if (activationSuccess && !isLoadingActivation) {
    return (
      <div
        className={`product-unlocked-success-dialog ${breakpoint}`}
      >
        <div className="product-unlocked-icon">
          <SuccessStarsIcon />
        </div>
        <div className="product-unlocked-title"> Congratulations! </div>
        <div className="product-unlocked-desc">
          You've successfully activated your
          <span className="product-name"> {activatedProductDetails.purchase.name}</span>.
        </div>

        <div className="consent-action-btns">
          <MNButton
            className="mn-product-unlocked-btn"
            fill="outline"
            color="primary"
            onClick={() => {
              hideDialog();
              goTo(
                ROUTES_URL.purchases.viewPurchase.replace(
                  ":id",
                  String(activatedProductDetails.purchase.id)
                )
              );
            }}
          >
            View Full Details
          </MNButton>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`product-unlocked-success-dialog ${breakpoint} loading`}
    >
      <div className="mn-flex item-center spinner">
        <IonSpinner color="primary" />
      </div>
    </div>
  )
};

export default ProductUnlockedSuccessDialog;

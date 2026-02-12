import "./ProductUnlockedDialog.scss";
import { useEffect } from "react";
import { SuccessStarsIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useMNDialogStore } from "components/MNDialog/store";
import { MNButton } from "components/MNButton/MNButton";
import { IonSpinner } from "@ionic/react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const ProductUnlockedSuccessDialog = ({ product }: { product: string }) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { isLoadingActivation, resetActivationPurchase } = useLoginStore();

  useEffect(() => {
    resetActivationPurchase();
  }, []);

  return (
    <div
      className={`product-unlocked-success-dialog ${breakpoint} ${
        isLoadingActivation ? "loading" : ""
      }`}
    >
      {isLoadingActivation ? (
        <div className="mn-flex item-center spinner">
          <IonSpinner color="primary" />
        </div>
      ) : (
        <>
          <div className="product-unlocked-icon">
            <SuccessStarsIcon />
          </div>
          <div className="product-unlocked-title"> Congratulations! </div>
          <div className="product-unlocked-desc">
            You've successfully activated your
            <span className="product-name"> {product}</span>.
          </div>

          <div className="consent-action-btns">
            <MNButton
              className="mn-product-unlocked-btn"
              fill="outline"
              color="primary"
              onClick={() => {
                hideDialog();
                goTo(ROUTES_URL.purchases.viewPurchase.replace(":id", "1"));
              }}
            >
              View Full Details
            </MNButton>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductUnlockedSuccessDialog;

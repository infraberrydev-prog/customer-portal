import "./ProductUnlockedDialog.scss";
import { SuccessStarsIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
// import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { MNButton } from "components/MNButton/MNButton";

const ProductUnlockedSuccessDialog = ({
  product,
}: {
  product: string;
}) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
//   const { goTo } = useNavigateAnimation();

  return (
    <div className={`product-unlocked-success-dialog ${breakpoint}`}>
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
          }}
        >
          View Details
        </MNButton>
      </div>
    </div>
  );
};

export default ProductUnlockedSuccessDialog;

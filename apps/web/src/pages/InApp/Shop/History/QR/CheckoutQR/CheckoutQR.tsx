import { DownloadIcon, QRPHSmall, SampleCheckoutQR } from "assets/index";
import "./CheckoutQR.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { formatCurrency } from "utils/lib/common";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import TransactionTimer from "pages/InApp/Shop/components/TransactionTimer/TransactionTimer";

const CheckoutQR = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  return (
    <div className={`mn-flex column gap-24 checkout-qr-page ${breakpoint}`}>
      <div
        className={`mn-flex column gap-32 checkout-qr-payment ${breakpoint}`}
      >
        <div className="mn-flex column gap-8">
          <QRPHSmall />
          <div className="checkout-qr-text">
            To pay via QRPH, the payer must open their bank or e-wallet app,
            select the QR scanner, and scan the generated code.
          </div>
        </div>
        <div className="mn-flex row between checkout-qr-amount">
          <div className="checkout-qr-amount-label">Payment amount:</div>
          <div className="checkout-qr-amount-value">
            {formatCurrency("8016")}
          </div>
          {/* to update once api is available */}
        </div>
      </div>
      <div className={`mn-flex column gap-8 checkout-qr-code ${breakpoint}`}>
        <span>
          Expires in <TransactionTimer cooldownTime={1000} />
        </span>
        <div>
          <SampleCheckoutQR />
        </div>
        {/* to update once api is available */}
      </div>
      <div className={`mn-flex checkout-qr-button ${breakpoint}`}>
        <MNButton
          className="save-qr-btn"
          fill="outline"
          onClick={() => {
            goTo(ROUTES_URL.shop.paymentSuccess);
          }}
        >
          <DownloadIcon />
          <div className="save-qr-btn-text">Save QR Code</div>
        </MNButton>
      </div>
    </div>
  );
};

export default CheckoutQR;

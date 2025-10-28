import { formatCurrency } from "utils/lib/common";
import "./QRSuccess.scss";
import { QRPHSuccess } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const QRSuccess = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();

  return (
    <div className="mn-flex column item-center gap-24 qr-success-page">
      <div
        className={`mn-flex column gap-24 item-center qr-success-page-contents ${breakpoint}`}
      >
        <QRPHSuccess />
        <div className="mn-flex column gap-8 item-center qr-success-text">
          <div className="payment-successful">Payment Successful!</div>
          <div className="payment-value">{formatCurrency("8016")}</div>
          <div className="payment-reference-number">
            Reference No.: 1239128631786
          </div>
        </div>
      </div>
      <div className={`qr-success-button ${breakpoint}`}>
        <MNButton onClick={() => goTo(`${ROUTES_URL.shop.index}?renderPage=2`)}>
          View Transactions
        </MNButton>
      </div>
    </div>
  );
};

export default QRSuccess;

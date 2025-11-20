import { DownloadIcon, QRPHSmall, SampleCheckoutQR } from "assets/index";
import "./CheckoutQR.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { formatCurrency } from "utils/lib/common";
import { useLocation } from "react-router-dom";
import { useRef } from "react";
import html2canvas from "html2canvas";

const CheckoutQR = () => {
  const breakpoint = useBreakpoint();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const amountParam = params.get("amount") || "0";
  const refParam = params.get("ref") || "";
  const qrParam = params.get("qr") || "";
  const qrCardRef = useRef<HTMLDivElement>(null);

  const handleSave = async () => {
    const el = qrCardRef.current;
    if (!el) return;
    const canvas = await html2canvas(el);
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = refParam ? `QR-${refParam}.png` : "QR-code.png";
    link.click();
  };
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
            {formatCurrency(amountParam)}
          </div>
        </div>
      </div>
      <div ref={qrCardRef} className={`mn-flex column gap-8 checkout-qr-code ${breakpoint}`}>
        {refParam ? (
          <div className="checkout-qr-ref">{`Ref#${refParam}`}</div>
        ) : (
          <span>Reference Number</span>
        )}
        <div>
          {qrParam ? (
            <img src={qrParam} alt={refParam ? `Checkout QR - Ref#${refParam}` : "Checkout QR"} />
          ) : (
            <SampleCheckoutQR />
          )}
        </div>
      </div>
      <div className={`mn-flex checkout-qr-button ${breakpoint}`}>
        <MNButton className="save-qr-btn" fill="outline" onClick={handleSave}>
          <DownloadIcon />
          <div className="save-qr-btn-text">Save QR Code</div>
        </MNButton>
      </div>
    </div>
  );
};

export default CheckoutQR;

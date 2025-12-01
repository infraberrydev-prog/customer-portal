import { DownloadIcon } from "assets/index";
import "./CheckoutQR.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { formatCurrency } from "utils/lib/common";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import ROUTES_URL from "routes/constants/routes";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { IonLabel } from "@ionic/react";

const CheckoutQR = () => {
  const breakpoint = useBreakpoint();
  const [searchParams] = useSearchParams();
  const amountParam = searchParams.get("amount") || "0";
  const refParam = searchParams.get("ref") || "";
  // TODO: Uncomment qrParam and remove catalog once the QRPH has finalized
  // const qrParam = searchParams.get("qr") || "";
  const catalog = searchParams.get("catalog") || "";
  const qrCardRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const qrLabel = `Reference no.: ${refParam}`;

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

  useEffect(() => {
    // Push a dummy entry so that back button stays in this page once,
    window.history.pushState(null, "", window.location.href);

    const onPopState = () => {
      navigate(ROUTES_URL.shop.index, { replace: true });
    };

    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, [navigate]);

  return (
    <div className={`mn-flex column gap-24 checkout-qr-page ${breakpoint}`}>
      <div
        className={`mn-flex column gap-32 checkout-qr-payment ${breakpoint}`}
      >
        {/* TODO: Uncomment once the QRPH has finalized */}
        {/* <div className="mn-flex column gap-8">
          <QRPHSmall />
          <div className="checkout-qr-text">
            To pay via QRPH, the payer must open their bank or e-wallet app,
            select the QR scanner, and scan the generated code.
          </div>
        </div> */}
        <div className="mn-flex row between checkout-qr-amount">
          <div className="checkout-qr-amount-label">Payment amount:</div>
          <div className="checkout-qr-amount-value">
            {formatCurrency(amountParam)}
          </div>
        </div>
      </div>
      <div
        ref={qrCardRef}
        className={`mn-flex column gap-8 checkout-qr-code ${breakpoint}`}
      >
        {refParam && <div className="checkout-qr-ref">{qrLabel}</div>}
        {/* TODO: Uncomment once the QRPH has finalized */}
        {/* {qrParam ? (
          <img
            src={qrParam}
            alt={refParam ? `Checkout QR - ${qrLabel}` : "Checkout QR"}
          />
        ) : (
          <div className="checkout-qr-noqr">No Available QR</div>
        )} */}

        {/* TODO: Remove once the QRPH has finalized */}
        {catalog === "MetroDental" && (
          <div
            className={`mn-flex column gap-8 metd-bank-details ${breakpoint}`}
          >
            <IonLabel className="mn-text bold checkout-qr-info">
              Please include the Reference No. in your payment notes so we can
              verify your payment. Once your payment is completed, you can check
              its status in your transaction history.
            </IonLabel>
            <MNKeyValuePair
              keyText="Account Name"
              value="Metro Dental Health Services Inc."
              className="row-item mn-flex gap-8 no-ellipsis"
              useCustomStyle={true}
            />
            <MNKeyValuePair
              keyText="Account Number"
              value="0000060450797"
              className="row-item mn-flex gap-8 no-ellipsis"
              useCustomStyle={true}
            />
            <MNKeyValuePair
              keyText="Bank Name"
              value="Security Bank - Gamboa Branch"
              className="row-item mn-flex gap-8 no-ellipsis"
              useCustomStyle={true}
            />
            <MNKeyValuePair
              keyText="Branch Address"
              value="Luz Building 116 Gamboa Street Legazpi Village Makati City"
              className="row-item mn-flex gap-8 no-ellipsis"
              useCustomStyle={true}
            />
          </div>
        )}
      </div>
      <div className={`mn-flex checkout-qr-button ${breakpoint}`}>
        <MNButton className="save-qr-btn" fill="outline" onClick={handleSave}>
          <DownloadIcon />
          {/* TODO: Replaced "Save Payment Info" with "Save QR Code" once the QRPH has finalized */}
          <div className="save-qr-btn-text">
            {/*Save QR Code*/}Save Payment Info
          </div>
        </MNButton>
      </div>
    </div>
  );
};

export default CheckoutQR;

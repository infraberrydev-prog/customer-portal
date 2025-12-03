import { DownloadIcon, QRPHSmall } from "assets/index";
import "./CheckoutQR.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { formatCurrency } from "utils/lib/common";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import ROUTES_URL from "routes/constants/routes";
import { IonLabel, IonSpinner } from "@ionic/react";
import { getTransactionDetail } from "services/shop/history";
import { usePollingQuery } from "utils/hooks/usePollingQuery";
import { isEmpty } from "lodash";

const CheckoutQR = () => {
  const breakpoint = useBreakpoint();
  const [searchParams] = useSearchParams();
  const amountParam = searchParams.get("amount") || "0";
  const refParam = searchParams.get("ref") || "";
  const qrCardRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const qrLabel = `Reference no.: ${refParam}`;

  const {
    data: fetchedPaymentDetail,
    isFetching: isFetchingPaymentDetail,
    pollingStopped: pollingStoppedFetchingPaymentDetail,
  } = usePollingQuery({
    queryKey: ["GET_TRANSACTION_DETAIL", refParam],
    queryFn: () =>
      getTransactionDetail({
        params: { referenceNumber: refParam },
      }),
    stopCondition: (data) => !isEmpty(data?.data[0]?.payments),
  });

  const fetchedQrCode = fetchedPaymentDetail?.data[0]?.payments[0]?.qrcode;
  const isFetchingPoolingPaymentDetail =
    isFetchingPaymentDetail || !pollingStoppedFetchingPaymentDetail;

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
      <div
        ref={qrCardRef}
        className={`mn-flex column gap-8 checkout-qr-code ${breakpoint}`}
      >
        {refParam && <div className="checkout-qr-ref">{qrLabel}</div>}
        {isFetchingPoolingPaymentDetail ? (
          // Loading state
          <div className="mn-flex row gap-4 item-center">
            <IonLabel>
              <i>Generating QR...</i>
            </IonLabel>
            <IonSpinner color="primary" />
          </div>
        ) : isEmpty(fetchedQrCode) ? (
          // No QR
          <div className="checkout-qr-noqr">No Available QR</div>
        ) : (
          // QR Code Display
          <img
            src={fetchedQrCode}
            alt={refParam ? `Checkout QR - ${qrLabel}` : "Checkout QR"}
          />
        )}
      </div>
      <div className={`mn-flex checkout-qr-button ${breakpoint}`}>
        <MNButton
          className="save-qr-btn"
          fill="outline"
          onClick={handleSave}
          disabled={isEmpty(fetchedQrCode) || isFetchingPoolingPaymentDetail}
        >
          <DownloadIcon />
          <div className="save-qr-btn-text">Save QR Code</div>
        </MNButton>
      </div>
    </div>
  );
};

export default CheckoutQR;

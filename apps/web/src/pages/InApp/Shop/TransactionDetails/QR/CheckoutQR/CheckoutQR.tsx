import { DownloadIcon, QRPHSmall } from "assets/index";
import "./CheckoutQR.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { formatCurrency } from "utils/lib/common";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import ROUTES_URL from "routes/constants/routes";
import { IonIcon, IonLabel, IonSpinner } from "@ionic/react";
import { getTransactionDetail } from "services/shop/history";
import { usePollingQuery } from "utils/hooks/usePollingQuery";
import { isEmpty } from "lodash";
import { getPaymentStatus, QUERY_KEY } from "services/shop/order";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { GetPaymentStatusResponse } from "types/Shop/order";
import { refreshOutline } from "ionicons/icons";
import { useFormsStore } from "stores/global/forms";
import { showToast } from "components/MNToastMessage/MNToastMessage";

const CheckoutQR = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const [searchParams] = useSearchParams();
  const amountParam = searchParams.get("amount") || "0";
  const refParam = searchParams.get("ref") || "";
  const qrCardRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { setFormLoading } = useFormsStore();

  const qrLabel = `Reference no.: ${refParam}`;

  /** Payment Detail Retrieval */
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

  /** Payment Status Retrieval */
  const checkPaymentStatus = (data: GetPaymentStatusResponse | undefined) => {
    const paymentStatus = data?.payment_status?.toUpperCase();

    const isPending = paymentStatus === "PENDING" || !paymentStatus;
    const isSuccess = paymentStatus === "SUCCESS" || paymentStatus === "EN00";
    const isFailed = !isPending && !isSuccess;

    return {
      isPending,
      isSuccess,
      isFailed,
    };
  };
  const requestPaymentStatus = !isEmpty(fetchedQrCode);

  const {
    data: fetchedPaymentStatus,
    isFetching: isFetchingPaymentStatus,
    pollingStopped: pollingStoppedFetchingPaymentStatus,
    restartPolling: restartPollingPaymentStatus,
  } = usePollingQuery({
    queryKey: [QUERY_KEY.getPaymentStatus, refParam],
    queryFn: () => getPaymentStatus({ referenceNumber: refParam }),
    stopCondition: (data) => !checkPaymentStatus(data).isPending,
    enabled: requestPaymentStatus,
  });

  const isFetchingPoolingPaymentStatus =
    isFetchingPaymentStatus || !pollingStoppedFetchingPaymentStatus;

  useEffect(() => {
    if (isFetchingPoolingPaymentStatus || !requestPaymentStatus) {
      return;
    }
    setFormLoading(false);
    const paymentStatus = checkPaymentStatus(fetchedPaymentStatus);
    if (paymentStatus.isSuccess) {
      const url = new URL(
        ROUTES_URL.shop.paymentSuccess,
        window.location.origin
      );
      url.searchParams.append("amount", amountParam);
      url.searchParams.append("ref", refParam);
      goTo(`${url.pathname}${url.search}`);
      return;
    }
    if (paymentStatus.isFailed) {
      showToast("error", {
        message: "Your payment could not be processed. Please try again",
      });
    }
  }, [
    requestPaymentStatus,
    fetchedPaymentStatus,
    isFetchingPoolingPaymentStatus,
  ]);

  /** Save QR Code */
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

  /** General useEffect */
  useEffect(() => {
    // Push a dummy entry so that back button stays in this page once,
    window.history.pushState(null, "", window.location.href);

    const onPopState = () => {
      navigate(ROUTES_URL.shop.index, { replace: true });
    };

    window.addEventListener("popstate", onPopState);

    return () => {
      setFormLoading(false);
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
      <div className={`mn-flex column checkout-qr-button ${breakpoint}`}>
        <MNButton
          className="action-btn"
          fill="outline"
          onClick={handleSave}
          disabled={isEmpty(fetchedQrCode) || isFetchingPoolingPaymentDetail}
        >
          <DownloadIcon />
          <div className="action-btn-text">Save QR Code</div>
        </MNButton>

        <MNButton
          className="action-btn"
          fill="outline"
          onClick={() => {
            setFormLoading(true);
            restartPollingPaymentStatus();
          }}
          disabled={isEmpty(fetchedQrCode) || isFetchingPoolingPaymentDetail}
          isFormComponent
        >
          <IonIcon src={refreshOutline}></IonIcon>
          <div className="action-btn-text">Refresh Payment Status</div>
        </MNButton>
      </div>
    </div>
  );
};

export default CheckoutQR;

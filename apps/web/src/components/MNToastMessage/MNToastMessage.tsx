import { IonIcon } from "@ionic/react";
import { alertCircleOutline, checkmarkCircleOutline } from "ionicons/icons";
import { isEmpty } from "lodash";
import React from "react";
import { ToastContainer, toast, ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./MNToastMessage.scss";

type ToastType = "success" | "error" | "info" | "warning";

interface ToastParams {
  title?: string;
  message: string;
  icon?: string;
  hideIcon?: boolean;
}

export const showToast = (
  type: ToastType,
  { title, message, icon, hideIcon }: ToastParams
) => {
  const renderIcon = icon
    ? icon
    : type === "success"
    ? checkmarkCircleOutline
    : alertCircleOutline;
  const options: ToastOptions = {
    position: "top-right",
    autoClose: 5000,
    theme: "colored",
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    icon: hideIcon ? (
      false
    ) : (
      <IonIcon className="mn-toast-icon" src={renderIcon} />
    ),
  };

  toast[type](
    <div className="mn-flex column">
      {title && !isEmpty(title) && <strong>{title}</strong>}
      <span>{message}</span>
    </div>,
    options
  );
};

const MNToastMessage: React.FC = () => {
  return <ToastContainer />;
};

export default MNToastMessage;

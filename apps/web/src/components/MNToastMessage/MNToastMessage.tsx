import { isEmpty } from "lodash";
import React from "react";
import { ToastContainer, toast, ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type ToastType = "success" | "error" | "info" | "warning";

interface ToastParams {
  title?: string;
  message: string;
}

export const showToast = (type: ToastType, { title, message }: ToastParams) => {
  const options: ToastOptions = {
    position: "top-right",
    autoClose: 5000,
    theme: "colored",
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
  };

  toast[type](
    <div className="mn-flex column">
      {title && !isEmpty(title) && <strong>{title}</strong>}
      <span>{message}</span>
    </div>,
    options
  );
};

const MNToastMessage: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <>
      {children}
      <ToastContainer />
    </>
  );
};

export default MNToastMessage;

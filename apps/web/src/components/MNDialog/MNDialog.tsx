import { useRef } from "react";
import { IonIcon, IonModal } from "@ionic/react";

import "./MNDialog.scss";
import { useMNDialogStore } from "./store";
import { closeOutline } from "ionicons/icons";

export const MNDialog = () => {
  const modal = useRef<HTMLIonModalElement>(null);
  const [isOpen, content, hideCloseBtn, hideDialog] = useMNDialogStore(
    (store) => [
      store.isOpen,
      store.content,
      store.hideCloseBtn,
      store.hideDialog,
    ]
  );
  const dismiss = () => {
    hideDialog();
  };

  return (
    <IonModal
      id="mn-dialog"
      className={`mn-dialog`}
      backdropDismiss={true}
      ref={modal}
      isOpen={isOpen}
      onDidDismiss={dismiss}
    >
      <div className={"mn-dialog-ctnr"}>
        {!hideCloseBtn && (
          <IonIcon
            className="mn-dialog-close-icon"
            src={closeOutline}
            onClick={dismiss}
          ></IonIcon>
        )}
        {content ? content : <></>}
      </div>
    </IonModal>
  );
};

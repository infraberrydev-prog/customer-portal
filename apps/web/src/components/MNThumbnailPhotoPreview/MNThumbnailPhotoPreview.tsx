import React from "react";
import { IonImg } from "@ionic/react";
import "./MNThumbnailPhotoPreview.scss";
import { useMNDialogStore } from "components/MNDialog/store";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";

interface iPhotoPreviewProps {
  image: string;
  title?: string;
  className?: string;
}

const MNThumbnailPhotoPreview: React.FC<iPhotoPreviewProps> = ({
  image,
  title,
  className,
}) => {
  const { showDialog, hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`mn-image-thumbnail-container ${className} ${breakpoint}`}>
      <IonImg
        className="mn-thumbnail-img"
        src={image}
        title={title}
        onClick={() => {
          showDialog({
            hideCloseBtn: true,
            dialogComponent: (
              <div className="mn-image-thumbnail-preview">
                <IonImg
                  src={image}
                  title={title}
                  class="mn-thumbnail-img-preview"
                />

                <MNButton
                  onClick={hideDialog}
                  className="mn-thumbnail-preview-cta-close"
                >
                  Close ID
                </MNButton>
              </div>
            ),
          });
        }}
      />
    </div>
  );
};

export default MNThumbnailPhotoPreview;

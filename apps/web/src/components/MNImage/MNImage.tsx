import { useState } from "react";

import { IonImg, IonSkeletonText } from "@ionic/react";

import { isValidImageUrl } from "utils/lib/common";

import "./MNImage.scss";

type Props = {
  src: string;
  fallbackSrc?: string;
  alt?: string;
  height?: number | string;
  loadingHeight?: number | string;
  className?: string;
  onLoading?: () => void;
  onLoad?: () => void;
  onError?: () => void;
};

const MNImage = ({
  src,
  fallbackSrc = "/assets/fallback.png",
  alt = "",
  height = 200,
  loadingHeight = 200,
  className,
  onLoading,
  onLoad,
  onError,
}: Props) => {
  const sanitizedSrc = isValidImageUrl(src) ? src : fallbackSrc;

  const [loading, setLoading] = useState(true);
  const [currentSrc, setCurrentSrc] = useState(sanitizedSrc);
  const [hasTriedFallback, setHasTriedFallback] = useState(false);

  return (
    <div
      className="mn-image"
      style={{ height: loading ? loadingHeight : height }}
    >
      <IonSkeletonText
        animated
        className={`skeleton ${loading ? "visible" : "hidden"}`}
      />

      <IonImg
        className={`image ${loading ? "hidden" : "visible"} ${className ?? ""}`}
        src={currentSrc}
        alt={alt}
        onIonImgWillLoad={() => {
          setLoading(true);
          onLoading?.();
        }}
        onIonImgDidLoad={() => {
          setLoading(false);
          onLoad?.();
        }}
        onIonError={() => {
          // first failure → switch to fallback
          if (!hasTriedFallback && fallbackSrc) {
            setHasTriedFallback(true);
            setCurrentSrc(fallbackSrc);
            return;
          }

          setLoading(false);
          onError?.();
        }}
      />
    </div>
  );
};

export default MNImage;

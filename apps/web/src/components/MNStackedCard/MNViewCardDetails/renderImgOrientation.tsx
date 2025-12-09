export const renderImgOrientation = (
  ionImgEl: HTMLIonImgElement | null,
  setOrientation: (orientation: "portrait" | "landscape" | null) => void
) => {
  if (!ionImgEl) return;

  const realImg = ionImgEl.shadowRoot?.querySelector("img") as HTMLImageElement | null;
  if (!realImg) return;
  
  const { naturalWidth, naturalHeight } = realImg;

  if (naturalWidth && naturalHeight) {
    const isLandscape = naturalWidth > naturalHeight;
    setOrientation(isLandscape ? "landscape" : "portrait");
  }
};

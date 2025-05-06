import { IonLoading } from "@ionic/react";

import "./MNLoader.scss";
import { useMNLoaderStore } from "./store";

export const MNLoader = () => {
  const { isMNLoading, mnLoadMsg } = useMNLoaderStore();
  return (
    <IonLoading
      cssClass="mn-loader"
      isOpen={isMNLoading}
      spinner="crescent"
      message={mnLoadMsg || ""}
    />
  );
};

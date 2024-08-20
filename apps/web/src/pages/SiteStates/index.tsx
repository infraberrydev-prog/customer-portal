import "./SiteStates.scss";
import { useRef } from "react";
import { IonContent, IonPage } from "@ionic/react";
import MNFooter from "../../components/private/MNFooter/MNFooter";
import { Outlet } from "react-router-dom";

const SiteStates = () => {
  const contentRef = useRef<HTMLIonContentElement | null>(null);

  return (
    <IonPage className="site-states-page">
      <IonContent ref={contentRef} scrollY={true} scrollEvents={true}>
        <Outlet />
        <MNFooter />
      </IonContent>
    </IonPage>
  );
};

export default SiteStates;

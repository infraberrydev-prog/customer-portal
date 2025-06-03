import { IonLabel } from "@ionic/react";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";

const ViewLoa = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`mm-loa-page ${breakpoint}`}>
        <IonLabel className="custom-form-name mn-font-lg bold">
          LOA Request
        </IonLabel>
        <div className="mm-loa-container">
          <div className="mm-loa-container-swiper"></div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ViewLoa;

import { IonLabel } from "@ionic/react";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import "./LoaView.scss";
import LoaTable from "./LoaTable/LoaTable";

const LoaView = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`mm-view-loa-page ${breakpoint}`}>
        <IonLabel className="custom-form-name mn-font-lg bold">
          LOA Requests
        </IonLabel>
        <div className={`mm-view-loa-container ${breakpoint}`}>
          <LoaTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LoaView;

import "./HealthCreditsWidget.scss";
import MNWalletWidget from "components/MNWalletWidget/MNWalletWidget";
import { IMNWalletWidget } from "components/MNWalletWidget/MNWalletWidget";
import { useBreakpoint } from "utils/global";
const HealthCreditsWidget = () => {
  const breakpoint = useBreakpoint();
  const widgetContent = [
    {
      type: "currency",
      value: "10,000",
      label: "Health Credit Balance",
      indicator: true,
      indicatorLabel: "Current Balance",
      enableToggleHiddenValue: true,
    },
    {
      type: "card",
      value: "0502 6189 3219 7312",
      label: "MediFlex Number",
      enableToggleHiddenValue: true,
      hasBgColor: true,
    },
  ] as IMNWalletWidget[];
  return (
    <div className={`health-credits-widget ${breakpoint}`}>
      {widgetContent.map((widget, index) => (
        <div className="hc-widget-item" key={index}>
          <MNWalletWidget {...widget} />
        </div>
      ))}
    </div>
  );
};

export default HealthCreditsWidget;

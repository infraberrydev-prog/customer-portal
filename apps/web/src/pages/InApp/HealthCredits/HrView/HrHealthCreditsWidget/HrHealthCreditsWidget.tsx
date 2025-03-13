import "./HrHealthCreditsWidget.scss";
import MNWalletWidget from "components/MNWalletWidget/MNWalletWidget";
import { IMNWalletWidget } from "components/MNWalletWidget/MNWalletWidget";
import { useBreakpoint } from "utils/global";
const HrHealthCreditsWidget = () => {
  const breakpoint = useBreakpoint();
  const widgetContent = [
    {
      type: "currency",
      value: "250,346",
      label: "Organization Health Credit Balance",
      indicator: true,
      indicatorLabel: "Current Balance",
      enableToggleHiddenValue: true,
    },
    {
      type: "currency",
      value: "50,000",
      label: "Required Disbursal Amount",
      indicator: true,
      indicatorColor: "warning",
      indicatorLabel: "For Jul 2024",
      enableToggleHiddenValue: true,
    },
  ] as IMNWalletWidget[];
  return (
    <div className={`hr-health-credits-widget ${breakpoint}`}>
      {widgetContent.map((widget, index) => (
        <div className="hr-hc-widget-item" key={index}>
          <MNWalletWidget {...widget} />
        </div>
      ))}
    </div>
  );
};

export default HrHealthCreditsWidget;

import "./HrHealthCreditsWidget.scss";
import MNWalletWidget from "components/MNWalletWidget/MNWalletWidget";
import { IMNWalletWidget } from "components/MNWalletWidget/MNWalletWidget";
import { useBreakpoint } from "utils/global";
import ROUTES_URL from "routes/constants/routes";
const HrHealthCreditsWidget = () => {
  const breakpoint = useBreakpoint();
  const widgetContent = [
    {
      type: "currency",
      value: "250,346",
      label: "Company Health Credit Balance",
      indicator: true,
      indicatorLabel: "Current Balance",
      enableToggleHiddenValue: true,
    },
    {
      type: "counter",
      value: "56",
      label: "Transfers",
      description: "Total transfers as of Jul 1 2024",
      redirectButtonLabel: "Go to Health Credits",
      redirectButtonLink: ROUTES_URL.healthCredits.index
    },
    {
      type: "counter",
      value: "40",
      label: "Active Employees",
      description: "Active employees joined as of Jul 1 2024",
      redirectButtonLabel: "Go to Health Credits",
      redirectButtonLink: ROUTES_URL.healthCredits.index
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

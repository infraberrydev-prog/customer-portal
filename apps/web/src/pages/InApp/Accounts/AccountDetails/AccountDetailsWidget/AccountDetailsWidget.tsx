import "./AccountDetailsWidget.scss";
import MNWalletWidget from "components/MNWalletWidget/MNWalletWidget";
import { IMNWalletWidget } from "components/MNWalletWidget/MNWalletWidget";
import { useBreakpoint } from "utils/global";

const AccountDetailsWidget = () => {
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
      value: "**** **** **** 7312",
      label: "Mediflex Number",
      hasBgColor: true,
    },
  ] as IMNWalletWidget[];
  return (
    <div className={`account-details-widget ${breakpoint}`}>
      {widgetContent.map((widget, index) => (
        <div className="ad-widget-item" key={index}>
          <MNWalletWidget {...widget} />
        </div>
      ))}
    </div>
  );
};

export default AccountDetailsWidget;

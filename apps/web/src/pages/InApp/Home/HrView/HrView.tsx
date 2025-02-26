import { IonLabel } from "@ionic/react";
import { useAuthStore } from "../../../../stores/global/auth";
import "./HrView.scss";
import HrHealthCreditsWidget from "./HrHealthCreditsWidget/HrHealthCreditsWidget";
import { startCase } from "lodash";
import { useBreakpoint } from "../../../../utils/global";
import TransactionTable from "./TransactionTable/TransactionTable";

export interface Transactions {
  id: number;
  type: string;
  jobLevel: string;
  numberOfEmployee: string;
  referenceNumber: string;
  amount: string;
  transactionDate: string;
}

const HrView = () => {
  const { authUser } = useAuthStore();
  // const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();

  return (
    <div className={`hr-home ${breakpoint}`}>
      {/* <HomeBanner /> */}
      <div className="hr-welcome-header">
        <div className="hr-welcome-ctnr">
          <IonLabel className="welcome-greetings">{`Hi, ${
            authUser && startCase(authUser.profile.personal.firstName)
          }!`}</IonLabel>
          <IonLabel className="welcome-msg">
            How can we help you today?
          </IonLabel>
        </div>
        <HrHealthCreditsWidget />
        <TransactionTable />
      </div>
    </div>
  );
};

export default HrView;

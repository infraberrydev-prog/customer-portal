import "./Home.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import EmployeeView from "./EmployeeView/EmployeeView";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import PayorView from "./PayorView/PayorView";

const Home = () => {
  const breakpoint = useBreakpoint();
  const { isPayor } = useAuthStore();

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="home-contents">
          {isPayor ? 
            <PayorView /> :
            <EmployeeView />
          }
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Home;

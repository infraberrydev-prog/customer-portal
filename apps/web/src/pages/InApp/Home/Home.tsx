import "./Home.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import EmployeeView from "./EmployeeView/EmployeeView";
import { useBreakpoint } from "../../../utils/global";

const Home = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="home-contents">
          <EmployeeView />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Home;

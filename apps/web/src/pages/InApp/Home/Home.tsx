import "./Home.scss";
import { useEffect } from "react";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import EmployeeView from "./EmployeeView/EmployeeView";
import { useBreakpoint } from "../../../utils/global";
import { useAuthStore } from "stores/global/auth";
import PayorView from "./PayorView/PayorView";

const Home = () => {
  const breakpoint = useBreakpoint();
  const {
    authUser,
    setIsPayor,
    setIsDependentAccount,
    setIsPrincipalAccount,
    isPayor,
  } = useAuthStore();

   useEffect(() => {
      const newIsPayor = Boolean(
        authUser?.accountDetails?.accountNumber && authUser?.accountDetails?.payor
      );
      setIsPayor(newIsPayor);
  
      const newIsDependentAccount = Boolean(
        authUser?.accountDetails?.payor &&
          authUser?.accountDetails?.accountType === "Dependent"
      );
      setIsDependentAccount(newIsDependentAccount);

      const newIsPrincipalAccount = Boolean(
        authUser?.accountDetails?.payor &&
          authUser?.accountDetails?.accountType === "Primary"
      );
      setIsPrincipalAccount(newIsPrincipalAccount);
    }, [authUser, setIsPayor, setIsDependentAccount, setIsPrincipalAccount]);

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

import { useLocation } from "react-router-dom";
import ReactGA from "react-ga4";
import { useEffect } from "react";

/*
*  note: how to use this 
* copy and paste the line below in App.tsx
* see line 38, of App.tsx
*/
// Initialize Google Analytics with tracking ID
// const GOOGLE_ANALYTICS_ID = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;
// ReactGA.initialize(GOOGLE_ANALYTICS_ID);

const useMNGoogleAnalyticsTracker = () => {
  const location = useLocation();
  useEffect(() => {
    const pageTitle = location.pathname.replace("/", "") ?? "";
    ReactGA.send({
      hitType: "pageview",
      page: location.pathname + location.search,
      title: pageTitle,
    });
  }, [location]);
};

export default useMNGoogleAnalyticsTracker;

import { useRouteAnimationStore } from "../../stores/navigation/animation";
import { Location, useNavigate } from "react-router-dom";

export const useNavigateAnimation = () => {
  const { setPrevUrl } = useRouteAnimationStore();
  const navigate = useNavigate();

  const goTo = (url: string | number, location: Location | number) => {
    const routerLocation = location as Location;
    const routeURL = url as string;

    if (routerLocation && routerLocation.pathname) {
      setPrevUrl(routerLocation.pathname);
    } else {
      setPrevUrl(location as number);
    }

    if (routeURL) {
      navigate(routeURL);
    } else {
      navigate(-1);
    }
  };
  return {
    goTo,
  };
};

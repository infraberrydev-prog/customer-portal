import { useRouteAnimationStore } from "../../stores/navigation/animation";
import { useNavigate } from "react-router-dom";

export const useNavigateAnimation = () => {
  const { setPrevUrl } = useRouteAnimationStore();
  const navigate = useNavigate();

  const goTo = (url: string | number, backUrl?: string | number) => {
    // console.log(`goTo hook - url: ${url} | backUrl: ${backUrl}`);
    if (typeof backUrl === "number" || typeof backUrl === "string") {
      setPrevUrl(backUrl);
    } else {
      setPrevUrl(typeof url === "number" ? url : location.pathname);
    }
    if (typeof url === "string") {
      navigate(url);
    } else {
      navigate(-1);
    }
  };

  return {
    goTo,
  };
};

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePageStore } from "stores/global/page";

export const useScrollToTop = (
  pageRef: React.MutableRefObject<HTMLDivElement | null> | null,
  mode?: string,
) => {
  const { setPageRef } = usePageStore();
  const location = useLocation();

  useEffect(() => {
    if (pageRef && pageRef.current) {
      pageRef.current.scrollTo({ top: 0, behavior: "instant" });
      setPageRef(pageRef);
    }
  }, [pageRef, location, mode]);
};
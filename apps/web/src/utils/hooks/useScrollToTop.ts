import { RefObject, useEffect } from "react";
import { usePageStore } from "stores/global/page";

export const useScrollToTop = <T>(
  ref: RefObject<HTMLDivElement | null> | null,
  trigger?: T,
  updatePageStore: boolean = true,  // default true, false if no updating the store value
) => {
  const { setPageRef } = usePageStore();
  useEffect(() => {
    if (ref && ref.current) {
      ref.current.scrollTo({ top: 0, behavior: "auto" });
      if (updatePageStore) setPageRef(ref);
    }
  }, [ref, trigger]);
};
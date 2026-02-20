import { RefObject, useEffect } from "react";
import { usePageStore } from "stores/global/page";

export const useScrollToTop = <T>(
  ref: RefObject<HTMLDivElement | HTMLIonContentElement | null> | null,
  trigger?: T,
  updatePageStore: boolean = true,  // default true, false if no updating the store value
  topValue: number = 0,
) => {
  const { setPageRef } = usePageStore();
  useEffect(() => {
    if (ref && ref.current) {
      ref.current.scrollTo({ top: topValue, behavior: "auto" });
      if (updatePageStore && (ref as RefObject<HTMLDivElement>)) setPageRef(ref as RefObject<HTMLDivElement>);
    }
  }, [ref, trigger]);
};
import React, { FC, MutableRefObject, useEffect, useRef } from "react";
import "./MNDesktopLayout.scss";
import MNHeader from "../private/MNHeader/MNHeader";
import MNFooter from "../private/MNFooter/MNFooter";
import MNSideMenu from "../MNSideMenu/MNSideMenu";
import { useLocation } from "react-router-dom";
import { usePageStore } from "stores/global/page";

interface iMNDesktopLayout {
  children: React.ReactNode;
}

const MNDesktopLayout: FC<iMNDesktopLayout> = ({ children }) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const { setPageRef } = usePageStore();

  useEffect(() => {
    if (pageRef && pageRef.current) {
      pageRef.current.scrollTo({ top: 0, behavior: "instant" });
      setPageRef(pageRef);
    }
  }, [location, pageRef]);

  return (
    <div className="mn-desktop-layout">
      <MNSideMenu />
      <div className="mn-desktop-contents">
        <MNHeader
          pageRef={pageRef as MutableRefObject<HTMLDivElement | null>}
        />
        <div
          className="mn-inner-content"
          ref={pageRef as MutableRefObject<HTMLDivElement | null>}
        >
          {children}
          <MNFooter />
        </div>
      </div>
    </div>
  );
};

export default MNDesktopLayout;

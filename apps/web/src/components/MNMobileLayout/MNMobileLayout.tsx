import React, { FC, MutableRefObject, useEffect, useRef } from "react";
import "./MNMobileLayout.scss";
import MNHeader from "../private/MNHeader/MNHeader";
import MNFooter from "../private/MNFooter/MNFooter";
import MNSideMenu from "../MNSideMenu/MNSideMenu";
import { useLocation } from "react-router-dom";

interface iMNMobileLayout {
  children: React.ReactNode;
}

const MNMobileLayout: FC<iMNMobileLayout> = ({ children }) => {
  const pageRef = useRef<HTMLDivElement | null>();
  const location = useLocation();

  useEffect(() => {
    if (pageRef && pageRef.current) {
      pageRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location, pageRef]);

  return (
    <div className="mn-mobile-layout">
      <MNSideMenu />
      <div className="mn-mobile-contents">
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

export default MNMobileLayout;

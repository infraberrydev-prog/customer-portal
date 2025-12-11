import "./MNMobileLayout.scss";
import React, { FC, MutableRefObject, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useScrollToTop } from "utils/hooks/useScrollToTop";
import MNHeader from "../private/MNHeader/MNHeader";
import MNFooter from "../private/MNFooter/MNFooter";
import MNSideMenu from "../MNSideMenu/MNSideMenu";

interface iMNMobileLayout {
  children: React.ReactNode;
}

const MNMobileLayout: FC<iMNMobileLayout> = ({ children }) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  
  useScrollToTop(pageRef, location);
  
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

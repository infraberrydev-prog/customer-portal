import "./MNDesktopLayout.scss";
import React, { FC, MutableRefObject, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useScrollToTop } from "utils/hooks/useScrollToTop";
import MNHeader from "../private/MNHeader/MNHeader";
import MNFooter from "../private/MNFooter/MNFooter";
import MNSideMenu from "../MNSideMenu/MNSideMenu";

interface iMNDesktopLayout {
  children: React.ReactNode;
}

const MNDesktopLayout: FC<iMNDesktopLayout> = ({ children }) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  
  useScrollToTop(pageRef, location);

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

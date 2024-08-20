import React, { FC, MutableRefObject, useRef } from "react";
import "./MNMobileLayout.scss";
import MNHeader from "../private/MNHeader/MNHeader";
import MNFooter from "../private/MNFooter/MNFooter";
import MNSideMenu from "../MNSideMenu/MNSideMenu";

interface iMNMobileLayout {
  children: React.ReactNode;
}

const MNMobileLayout: FC<iMNMobileLayout> = ({ children }) => {
  const pageRef = useRef<HTMLDivElement | null>();

  return (
    <div className="mn-mobile-layout">
      <MNSideMenu />
      <div
        className="mn-mobile-contents"
        ref={pageRef as MutableRefObject<HTMLDivElement | null>}
      >
        <MNHeader
          pageRef={pageRef as MutableRefObject<HTMLDivElement | null>}
        />
        <div className="mn-inner-content">
          {children}
          <MNFooter />
        </div>
      </div>
    </div>
  );
};

export default MNMobileLayout;

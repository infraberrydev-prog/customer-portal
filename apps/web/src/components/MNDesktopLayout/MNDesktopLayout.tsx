import React, { FC, MutableRefObject, useRef } from "react";
import "./MNDesktopLayout.scss";
import MNHeader from "../private/MNHeader/MNHeader";
import MNFooter from "../private/MNFooter/MNFooter";
import MNSideMenu from "../MNSideMenu/MNSideMenu";

interface iMNDesktopLayout {
  children: React.ReactNode;
}

const MNDesktopLayout: FC<iMNDesktopLayout> = ({ children }) => {
  const pageRef = useRef<HTMLDivElement | null>();

  return (
    <div className="mn-desktop-layout">
      <MNSideMenu />
      <div
        className="mn-desktop-contents"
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

export default MNDesktopLayout;

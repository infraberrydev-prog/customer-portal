import React, { useEffect, useRef, useState } from "react";
import "./Header.scss";
import { IonIcon } from "@ionic/react";
import { close, menu } from "ionicons/icons";
import Menu from "./Menu/Menu";
import { useLocation } from "react-use";
import { usePageStore } from "../../../../stores/global/page";
import { HeaderLogo } from "../../../../assets";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";

interface iMobileHeader {
  hideItems?: boolean;
}

const Header: React.FC<iMobileHeader> = ({ hideItems }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setDropdownClose } = usePageStore();
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { validSubDomain } = useSubdomainValidator();
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    setDropdownClose(() => {
      // work around - swiper js, cancel the html events
      setIsMenuOpen(false);
    });
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="logo">
        <HeaderLogo />
      </div>
      {!validSubDomain && (
        <div ref={menuRef}>
          {!hideItems && (
            <div className="burger-menu" onClick={toggleMenu}>
              {isMenuOpen ? <IonIcon src={close} /> : <IonIcon src={menu} />}
            </div>
          )}
          {isMenuOpen && <Menu />}
        </div>
      )}
    </header>
  );
};

export default Header;

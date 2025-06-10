import React, { useEffect, useRef, useState } from "react";
import "./Header.scss";
import { IonIcon } from "@ionic/react";
import { close, menu } from "ionicons/icons";
import Menu from "./Menu/Menu";
import { useLocation } from "react-use";
import { usePageStore } from "../../../../stores/global/page";
import { HeaderLogo } from "../../../../assets";
import { isEmpty } from "lodash";
import { SUB_DOMAINS_SLUGS_CONFIG } from "types/Global/constants";

interface iMobileHeader {
  hideItems?: boolean;
}

const Header: React.FC<iMobileHeader> = ({ hideItems }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setDropdownClose } = usePageStore();
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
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

  const flattenHostNameSlug = (hostname: string): string => {
    // Match optional environment prefix, payor part, and customer suffix
    const match = hostname.match(/^(dev-|uat-)?(.+?)(-customer)$/);

    if (!match) return hostname; // fallback if format is unexpected

    const env = match[1] || ""; // dev- or uat-
    const payor = match[2].replace(/-/g, ""); // remove dashes from payor only
    const suffix = match[3]; // -customer

    return `${env}${payor}${suffix}`;
  };

  const keyValue = Object.values(SUB_DOMAINS_SLUGS_CONFIG);
  const urlHostname = flattenHostNameSlug(window.location.hostname);
  const hostNamePrefix =
    urlHostname && !isEmpty(urlHostname) ? urlHostname.split(".")[0] : null;
  const validSubDomain = keyValue.some((slug) => urlHostname.includes(slug));
  console.log("validSubDomain --- ", validSubDomain, hostNamePrefix);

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

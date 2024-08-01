import React, { useEffect, useRef, useState } from "react";
import "./Menu.scss";
import { IonIcon } from "@ionic/react";
import { chevronDown, chevronUp } from "ionicons/icons";
import ROUTES_URL from "routes/constants/routes";

const Menu: React.FC = () => {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const submenuRef = useRef<HTMLUListElement>(null);
  const [submenuHeight, setSubmenuHeight] = useState("0px");
  const toggleSubMenu = () => {
    setIsSubMenuOpen(!isSubMenuOpen);
  };

  useEffect(() => {
    if (submenuRef.current) {
      setSubmenuHeight(
        isSubMenuOpen ? `${submenuRef.current.scrollHeight}px` : "0px"
      );
    }
  }, [isSubMenuOpen]);

  return (
    <div className="menu">
      <ul>
        <li
          onClick={() => {
            window.location.href = ROUTES_URL.landing.index;
          }}
        >
          Home
        </li>
        <li
          onClick={() => {
            window.location.href = ROUTES_URL.landing.ourStory;
          }}
        >
          Our Story
        </li>
        <li
          onClick={() => {
            window.location.href = ROUTES_URL.landing.healthContent;
          }}
        >
          Health Content
        </li>
        <li
          onClick={() => {
            window.location.href = ROUTES_URL.landing.contactUs;
          }}
        >
          Contact Us
        </li>
        <li className="dropdown">
          <div className="mn-flex gap-8" onClick={toggleSubMenu}>
            <span>Be Our Partner</span>
            <span>
              {isSubMenuOpen ? (
                <IonIcon src={chevronUp} />
              ) : (
                <IonIcon src={chevronDown} />
              )}
            </span>
          </div>

          <ul
            className="submenu"
            ref={submenuRef}
            style={{ height: submenuHeight, overflow: "hidden" }}
          >
            <li
              onClick={() => {
                window.location.href = ROUTES_URL.landing.merchant;
              }}
            >
              Be a Merchant
            </li>
            <li
              onClick={() => {
                window.location.href = ROUTES_URL.landing.customer;
              }}
            >
              Be a Customer
            </li>
            <li
              onClick={() => {
                window.location.href = ROUTES_URL.landing.beneficiaries;
              }}
            >
              Beneficiaries
            </li>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default Menu;

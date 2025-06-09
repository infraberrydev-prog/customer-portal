import { FC, MutableRefObject } from "react";
import { createBreakpoint } from "react-use";

import "./Header.scss";
import ROUTES_URL from "routes/constants/routes";
import MobileHeader from "./Mobile/Header";
import { HeaderLogo } from "../../../assets";
import DropdownButton from "./DropdownButton/DropdownButton";
import { SUB_DOMAINS_SLUGS_CONFIG } from "types/Global/constants";
import { isEmpty } from "lodash";

const useBreakpoint = createBreakpoint({
  mobile: 350,
  laptop: 1024,
  tablet: 768,
});

interface iHeader {
  // note in ionic-react needs to add ref to handle scroll
  pageRef: MutableRefObject<HTMLIonContentElement>;
  hideItems?: boolean;
}

const Header: FC<iHeader> = ({ pageRef, hideItems }) => {
  const breakpoint = useBreakpoint();
  const isMobileandTablet = breakpoint === "mobile" || breakpoint === "tablet";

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


  return isMobileandTablet ? (
    <MobileHeader hideItems={hideItems} />
  ) : (
    <div className={`landing-header stickyHeader`}>
      <div
        className="logo-container"
        onClick={() => {
          window.location.href = ROUTES_URL.landing.index;
        }}
      >
        <HeaderLogo />
      </div>
      {!hideItems && !validSubDomain && (
        <nav className="landing-nav">
          <ul className="landing-nav-list">
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.index;
                }}
                className={`landing-nav-link primary`}
              >
                Home
              </a>
            </li>
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.ourStory;
                }}
                className={`landing-nav-link primary`}
              >
                Our Story
              </a>
            </li>
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.healthContent;
                }}
                className={`landing-nav-link primary`}
              >
                Health Content
              </a>
            </li>
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.contactUs;
                }}
                className={`landing-nav-link primary`}
              >
                Contact Us
              </a>
            </li>
          </ul>
          <DropdownButton
            items={[
              {
                text: "Be a Merchant",
                handleOnClick: () => {
                  window.location.href = ROUTES_URL.landing.merchant;
                },
              },
              {
                text: "Be a Customer",
                handleOnClick: () => {
                  window.location.href = ROUTES_URL.landing.customer;
                },
              },
              {
                text: "Beneficiaries",
                handleOnClick: () => {
                  window.location.href = ROUTES_URL.landing.beneficiaries;
                },
              },
            ]}
            btnLabel="Be Our Partner"
            btnStyles="be-partner-btn dark"
            pageRef={pageRef}
          />
        </nav>
      )}
    </div>
  );
};

export default Header;

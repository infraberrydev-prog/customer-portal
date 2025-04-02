import { IonButton, IonIcon, IonLabel } from "@ionic/react";
import "./MNSytemTray.scss";
import { useLocation } from "react-router-dom";
import React, {
  FC,
  MouseEvent,
  MutableRefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { chevronDown } from "ionicons/icons";
import {
  PAGE_VIEW_CONFIG,
  MEMBER_ACCOUNT_TYPE_CONFIG,
} from "../../types/Global/constants";
import { useAuthStore } from "../../stores/global/auth";
import { useBreakpoint } from "../../utils/global";
import { shallow } from "zustand/shallow";
import { isEmpty } from "lodash";
import { USER_ROLES_CONFIG } from "types/Global/roles";

interface iMNSytemTray {
  dropdownItems: {
    icon: React.ReactNode;
    text: string;
    hidden?: boolean;
    disabled?: boolean;
    handleOnClick: () => void;
  }[];
  pageRef: MutableRefObject<HTMLDivElement | null>;
}

const getInitials = (name: string) => {
  const nameArray = name.split(" ");
  if (nameArray.length === 1) return nameArray[0][0]?.toUpperCase();
  return `${nameArray[0][0]?.toUpperCase()}${nameArray[1][0]?.toUpperCase()}`;
};

const MNSytemTray: FC<iMNSytemTray> = ({ dropdownItems, pageRef }) => {
  const [pageView, authUser] = useAuthStore(
    (store) => [store.pageView, store.authUser],
    shallow
  );
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const userRole = useMemo(() => {
    const type =
      MEMBER_ACCOUNT_TYPE_CONFIG[
        authUser?.employmentInformation.account.type.code || "C"
      ];
    return pageView === PAGE_VIEW_CONFIG.employee
      ? "Member"
      : type.name === MEMBER_ACCOUNT_TYPE_CONFIG.L.name
      ? authUser?.roles[0].name
      : USER_ROLES_CONFIG[1].name;
  }, [pageView]);
  const userName =
    authUser && authUser.profile.personal
      ? `${authUser?.profile.personal.firstName} ${authUser?.profile.personal.lastName}`
      : "";

  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent<Document>) => {
    if (
      dropdownRef.current &&
      !(dropdownRef.current as HTMLDivElement).contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  const handleScroll = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (pageRef && pageRef.current) {
      pageRef.current.addEventListener(
        "mousedown",
        handleClickOutside as unknown as EventListener
      );
      pageRef.current.addEventListener(
        "touchstart",
        handleClickOutside as unknown as EventListener
      );
      pageRef.current.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (pageRef && pageRef.current) {
        pageRef.current.removeEventListener(
          "mousedown",
          handleClickOutside as unknown as EventListener
        );
        pageRef.current.removeEventListener(
          "touchstart",
          handleClickOutside as unknown as EventListener
        );
        pageRef.current.removeEventListener("scroll", handleScroll);
      }
    };
  }, [pageRef]);

  return (
    <div
      className={`mn-header-dropdown ${pageView} ${breakpoint}`}
      ref={dropdownRef}
    >
      <IonButton
        mode="ios"
        fill="clear"
        className="mn-header-system-btn ion-no-padding ion-no-margin"
        onClick={toggleDropdown}
      >
        <div className="mn-tray-btn-ctnr">
          <div className="mn-header-avatar">
            <IonLabel className="mn-avatar-name">
              {userName && !isEmpty(userName) ? getInitials(userName) : "-"}
            </IonLabel>
          </div>
          {!isMobile && (
            <div className="role-name-ctnr">
              <IonLabel
                className={"mn-header-name ion-no-padding ion-no-margin"}
              >
                {userName}
              </IonLabel>
              <div className={`mn-header-user-role ${userRole}`}>
                {userRole}
              </div>
            </div>
          )}
          <IonIcon
            src={chevronDown}
            // color={pageView === PAGE_VIEW_CONFIG.employee ? "medium" : "light"}
            color="medium"
          />
        </div>
      </IonButton>
      {isOpen && (
        <div className="mn-header-dropdown-menu">
          {dropdownItems.map((dropdownItem, index) => {
            if (dropdownItem.hidden) {
              return <React.Fragment key={index}></React.Fragment>;
            }

            return (
              <div
                className={`mn-header-dropdown-item ${
                  dropdownItem.disabled && "disabled"
                }`}
                key={index}
                onClick={() => {
                  dropdownItem.handleOnClick();
                  setIsOpen(false);
                }}
              >
                {dropdownItem.icon}
                {dropdownItem.text}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MNSytemTray;

import { MutableRefObject, useMemo } from "react";
import "./MNHeader.scss";
import MNSytemTray from "../../MNSytemTray/MNSytemTray";
import { IonIcon, IonMenuToggle } from "@ionic/react";
import {
  businessOutline,
  logOutOutline,
  menu,
  personOutline,
  sync,
} from "ionicons/icons";
import ROUTES_URL from "../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../utils/hooks/useNavigateAnimation";
import { useMNDialogStore } from "../../MNDialog/store";
import LogOutDialog from "./LogOutDialog/LogOutDialog";
// import MNWallet from "../../MNWallet/MNWallet";
import {
  MEMBER_STATUS_CONFIG,
  PAGE_VIEW_CONFIG,
} from "../../../types/Global/constants";
import { compact, find, includes, isEmpty } from "lodash";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";
import { UserRole } from "../../../types/User/users";
import { ALLOWED_ADMIN_ROLES_ID } from "../../../types/Global/roles";
import { useMemberManagementStore } from "../../../pages/InApp/MemberManagement/store";
import { useMemberEditIdStore } from "../../../pages/InApp/LinkedIds/EditAnId/store";

const MNHeader = ({
  pageRef,
}: {
  pageRef: MutableRefObject<HTMLDivElement | null>;
}) => {
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { showDialog } = useMNDialogStore();
  const { pageView, setPageView, authUser } = useAuthStore();
  const isAllowedRole = !isEmpty(
    find(authUser?.roles, (role: UserRole) =>
      includes(ALLOWED_ADMIN_ROLES_ID, role.id)
    )
  ); // todo: RBAC move this - to util check

  const isVerifiedAllowedRole =
    isAllowedRole && authUser?.profile.status === MEMBER_STATUS_CONFIG.A.id;

  const { uploadingOnprogress } = useMemberManagementStore();
  const { linkedIDChangeOnProgress } = useMemberEditIdStore();
  const { editMemberOnProgress } = useMemberManagementStore();

  const allowToSwitch =
    !editMemberOnProgress && !linkedIDChangeOnProgress && !uploadingOnprogress;

  const headerDropdownItems = useMemo(() => {
    return compact(
      pageView === "employee"
        ? [
            {
              icon: <IonIcon src={personOutline} />,
              text: "Profile",
              handleOnClick: () => {
                goTo(ROUTES_URL.profile.index, location.pathname);
              },
            },
            isAllowedRole && {
              icon: <IonIcon src={sync} />,
              text: "Switch to Organization View",
              // hidden: true,
              handleOnClick: () => {
                if (allowToSwitch) {
                  setPageView(PAGE_VIEW_CONFIG.hr);
                }
                goTo(ROUTES_URL.home.index, location.pathname);
              },
            },
          ]
        : [
            {
              icon: <IonIcon src={personOutline} />,
              text: "Profile",
              disabled: !isVerifiedAllowedRole,
              handleOnClick: () => {
                goTo(ROUTES_URL.profile.index, location.pathname);
              },
            },
            {
              icon: <IonIcon src={businessOutline} />,
              text: "Organization Profile",
              handleOnClick: () => {
                goTo(ROUTES_URL.companyProfile.index, location.pathname);
              },
            },
            {
              icon: <IonIcon src={sync} />,
              text: "Switch to Member View",
              disabled: !isVerifiedAllowedRole,
              handleOnClick: () => {
                if (allowToSwitch) {
                  setPageView(PAGE_VIEW_CONFIG.employee);
                }
                goTo(ROUTES_URL.memberManagement.index, location.pathname);
              },
            },
          ]
    );
  }, [pageView, isAllowedRole, isVerifiedAllowedRole, allowToSwitch]);

  return (
    <nav className={`mn-private-nav ${pageView} ${breakpoint}`}>
      <div className="mn-private-contents">
        {isMobile && (
          <IonMenuToggle>
            <button className="mn-menu-btn">
              <IonIcon
                className="mn-menu-icon"
                src={menu}
                color={pageView === "employee" ? "medium" : "light"}
              />
            </button>
          </IonMenuToggle>
        )}
        <div className="mn-wallet-tray">
          {/* <MNWallet /> temporary remove wallet */}
          <MNSytemTray
            pageRef={pageRef}
            dropdownItems={[
              ...headerDropdownItems,
              {
                icon: <IonIcon src={logOutOutline} />,
                text: "Log Out",
                handleOnClick: () => {
                  showDialog({
                    dialogComponent: <LogOutDialog />,
                    hideCloseBtn: true,
                  });
                },
              },
            ]}
          />
        </div>
      </div>
    </nav>
  );
};

export default MNHeader;

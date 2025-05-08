import "./IdWidget.scss";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { NoIDsIcon, VerifiedIcon, CardLogo } from "assets/index";
import { useBreakpoint } from "../../../../../utils/global";
import { MNKeyValuePair } from "../../../../../components/MNKeyValuePair/MNKeyValuePair";
// import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
// import { getIdUrlByType } from "../../config";
import { useAuthStore } from "stores/global/auth";
import { MNButton } from "../../../../../components/MNButton/MNButton";
import { addOutline } from "ionicons/icons";
import { useNavigateAnimation } from "../../../../../utils/hooks/useNavigateAnimation";
// import { useMNDialogStore } from "../../../../../components/MNDialog/store";
// import ShareInfoConsentDialog from "../../../MemberManagement/ShareInfoConsentDialog/ShareInfoConsentDialog";
import ROUTES_URL from "../../../../../routes/constants/routes";
import { isEmpty } from "lodash";
// import { VERIFY_IDS_CONFIG } from "../../../../../types/Global/constants";
// import { formatPhicNumber } from "../../../../../utils/lib/common";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "../../../../../utils/lib/validations";
// import { iMemberLinkedId } from "../../../../../types/User/users";
// import { useMNPagination } from "utils/hooks/useMNPagination";
// import MNPagination from "components/MNPagination/MNPagination";
import { useMemo } from "react";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";
import MNViewMemberCardDetails from "components/MNStackedCard/MNViewMemberCardDetails/MNViewMemberCardDetails";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMemberData } from "pages/InApp/Home/EmployeeView/MemberCard/provider";

type CardTypes = "MemberCard" | "DependentCard" | "OtherCard";
const IdWidget = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();
  const memberData = useMemberData();
  const { showDialog } = useMNDialogStore();

  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  // const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const cards = [
    {
      type: "MemberCard" as CardTypes,
    },
  ];

  const handleClickAddID = () => {
    goTo(ROUTES_URL.memberLinkedIds.index);
    // showDialog({
    //   dialogComponent: (
    //     <ShareInfoConsentDialog
    //       onClickAgreeRoute={() => {
    //         goTo(ROUTES_URL.memberLinkedIds.index);
    //       }}
    //     />
    //   ),
    //   hideCloseBtn: true,
    // });
  };

  const renderIdView = useMemo(() => {
    if (authUser && !isEmpty(authUser?.profile?.cardInformation?.cardNumber)) {
      return (
        <div className={`id-widget-profile ${breakpoint}`}>
          <div
            className="id-card-container"
            onClick={() => {
              showDialog({
                dialogComponent: (
                  <MNViewMemberCardDetails cards={cards} data={memberData} />
                ),
                hideCloseBtn: true,
              });
            }}
          >
            <MemberCard data={memberData} mode="widget" />
          </div>
          <div className="mn-card card-padding-16 mn-flex column gap-16">
            <div className={`id-logo-verified-container ${breakpoint}`}>
              <div className="id-type-label mn-ellipsis">
                {authUser?.employmentInformation?.account?.name}
              </div>
              <div className="mn-flex gap-8 item-center">
                {authUser &&
                !isEmpty(authUser?.employmentInformation?.account?.logoUrl) ? (
                  <IonImg
                    className="widget-mdeflex-img-company"
                    src={String(
                      authUser?.employmentInformation?.account?.logoUrl
                    )}
                  />
                ) : (
                  <CardLogo className="widget-mdeflex-img-company placeholder" />
                )}
                <div className="id-verified-cntnr">
                  Verified
                  <VerifiedIcon className="verified-icon" />
                </div>
              </div>
            </div>
            <div className="id-card-contents">
              <MNKeyValuePair
                keyText={"Account Number"}
                value={memberData?.employeeNumber}
              />
              <MNKeyValuePair
                keyText={"Card Number"}
                value={maskNumber(memberData?.cardNumber || "")}
              />
              <MNKeyValuePair
                keyText="Date Verified"
                value={dayjs(memberData?.dateIssued).format(
                  DEFAULT_DATE_FORMAT
                )}
              />
            </div>
          </div>
        </div>
      );
    } else {
      <div className={`no-ids ${breakpoint}`}>
        {<NoIDsIcon className="no-ids-image" />}
        <IonLabel className="no-ids-label">No linked IDs yet.</IonLabel>
      </div>;
    }
  }, []);

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="id-title-btn-cntnr">
          <div className="profile-details-subtitle">Linked IDs</div>
          <MNButton
            className="add-new-id-btn"
            fill="outline"
            color="primary"
            onClick={handleClickAddID}
          >
            <IonIcon src={addOutline} />
            View Your Linked IDs
          </MNButton>
        </div>
        {renderIdView}
      </div>
    </div>
  );
};

export default IdWidget;

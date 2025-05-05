import { IonLabel, IonImg } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
// import QRCode from "react-qr-code";
import "./MNStackedCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import { useMNDialogStore } from "components/MNDialog/store";
import MNViewMemberCardDetails from "./MNViewMemberCardDetails/MNViewMemberCardDetails";
import { useBreakpoint } from "utils/global";
// import ROUTES_URL from "routes/constants/routes";
import { useAuthStore } from "stores/global/auth";
import { useMemberData } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { MNIWatermark, SiteLogo } from "../../assets";
import { includes } from "lodash";
// import { validIdsType } from "types/Global/constants";
import { Fragment } from "react";

// const APP_URL = import.meta.env.VITE_APP_URL;

export interface iMNStackedCardDetails {
  type: string;
  frontSrc?: string;
  backSrc?: string;
}
interface iMNStackedCard {
  cards: iMNStackedCardDetails[];
  isThumbnail?: boolean;
}

const MNStackedCard = ({ cards, isThumbnail }: iMNStackedCard) => {
  const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();
  const memberData = useMemberData();
  const breakpoint = useBreakpoint();

  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  return (
    <div className={`stacked-cards ${breakpoint}`}>
      {cards.map((card, index) => (
        <Fragment key={index}>
          {card.type === "MemberCard" ? (
            <div
              className={`mediflex-card-content ${breakpoint} ${
                cards.length > 1 ? "stack-card" : ""
              } ${isThumbnail ? "member-card-small" : ""}`}
              onClick={() => {
                if (!isThumbnail) {
                  showDialog({
                    dialogComponent: <MNViewMemberCardDetails cards={cards} data={memberData}/>,
                    hideCloseBtn: true,
                  });
                }
              }}
            >
              <IonImg className="mdeflex-img-bg" src={mediflexCard} />

              <div className="mdeflex-img-company-container">
                {memberData.logoUrl && !isEmpty(memberData.logoUrl) ? (
                  <IonImg
                    className="mdeflex-img-company"
                    src={memberData.logoUrl}
                  />
                ) : (
                  <SiteLogo className="mdeflex-img-company placeholder" />
                )}
              </div>

              <div className="mdeflex-img-company-container-watermark">
                {authUser &&
                authUser.employmentInformation.account && // TODO HARD CODED - refactor this PHILG-2677, BE will return a watermark logo url
                includes(
                  authUser.employmentInformation.account.name.toLowerCase(),
                  "medilink"
                ) ? (
                  <MNIWatermark className="mdeflex-img-company-watermark mniDefault" />
                ) : memberData.watermarkLogoUrl &&
                  !isEmpty(memberData.watermarkLogoUrl) ? (
                  <IonImg
                    className="mdeflex-img-company-watermark"
                    src={memberData.watermarkLogoUrl}
                  />
                ) : memberData.logoUrl && !isEmpty(memberData.logoUrl) ? (
                  <IonImg
                    className="mdeflex-img-company-watermark"
                    src={memberData.logoUrl}
                  />
                ) : (
                  <SiteLogo className="mdeflex-img-company-watermark placeholder" />
                )}
              </div>

              <div className="member-id-card-info">
                <IonLabel className="member-id">
                  {maskNumber(memberData.cardNumber)}
                </IonLabel>
                <IonLabel className="member-id-name">
                  {memberData.firstName}{" "}
                  {`${
                    memberData.middleName
                      ? `${memberData.middleName?.charAt(0)}.`
                      : ""
                  }`}{" "}
                  {memberData.lastName}
                </IonLabel>
                <IonLabel className="member-id-org-name">
                  {authUser?.employmentInformation.account.name}{" "}
                </IonLabel>
              </div>
            </div>
          ) : (
            <IonImg
              className={`mdeflex-other-card ${
                cards.length > 1 ? "stack-card" : ""
              }`}
              src={card.frontSrc}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
};

export default MNStackedCard;

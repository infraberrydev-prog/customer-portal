import { IonLabel, IonImg } from "@ionic/react";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import { useBreakpoint } from "utils/global";
import { CardLogo } from "assets/index";
import { isEmpty } from "lodash";
import oonaCard from "assets/banners/oonaCard.png";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import {
  formatCardNumberSpace,
  // formatToTitleCase,
} from "utils/lib/common";
import { useWindowSize } from "react-use";
import { IS_DEMO } from "types/Global/constants";

export interface iDependentMemberCardProps {
  account_number: string;
  accountName: string;
  account_type: string;
  policyNumber: string;
  card_number: string;
  coverage_end_date: string;
  coverage_start_date: string;
  dateIssued: string;
  faceUrl: string;
  cardLogo: string;
  max_coverage_limit: string;
  name: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  relationship: string;
  watermarkLogoUrl: string;
  principalName: string;
  type: string;
  cardBackground: string;
}

const MemberCard = ({
  dependentData,
}: {
  dependentData: iDependentMemberCardProps;
}) => {
  const breakpoint = useBreakpoint();
  const { isOona } = useSubdomainStore();
  const { width } = useWindowSize();
  const isSmallestDevice = width == 360;
  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  return (
    <div
      className={`member-card-content ${breakpoint} ${
        dependentData.type === "OONA" && "oona"
      }`}
    >
      <IonImg
        className={
          dependentData.type === "OONA"
            ? `mdeflex-img-bg ${IS_DEMO ? "demo" : "oona"}`
            : `mdeflex-img-bg ${IS_DEMO ? "demo" : ""}`
        }
        src={
          dependentData.type === "OONA"
            ? IS_DEMO
              ? dependentData.cardBackground
                ? dependentData.cardBackground
                : oonaCard
              : oonaCard
            : IS_DEMO
            ? dependentData.cardBackground
              ? dependentData.cardBackground
              : mediflexCard
            : mediflexCard
        }
      />
      <div className="mdeflex-img-company-container">
        {dependentData.cardLogo && !isEmpty(dependentData.cardLogo) && (
          <IonImg
            className={
              dependentData.type === "OONA"
                ? `mdeflex-img-company ${
                    IS_DEMO ? "demo" : "oona"
                  } ${breakpoint} ${isSmallestDevice && "isSmallestDevice"}`
                : IS_DEMO && dependentData.type !== "mediflex"
                ? "demo"
                : `mdeflex-img-company ${breakpoint}`
            }
            src={dependentData.cardLogo}
          />
        )}
        {/* {dependentData.cardLogo && !isEmpty(dependentData.cardLogo) ? (
          <IonImg
            className={
              dependentData.type === "OONA"
                ? "mdeflex-img-company oona"
                : "mdeflex-img-company"
            }
            src={dependentData.cardLogo}
          />
        ) : dependentData.type === "OONA" ? (
          <IonImg
            className={"mdeflex-img-company oona"}
            src={
              "https://mediflex-upload.s3.ap-southeast-1.amazonaws.com/Organization_176/Logos/Oona%20Logo%203%20(1).png"
            }
          />
        ) : (
          <CardLogo className="mdeflex-img-company placeholder" />
        )} */}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {dependentData && dependentData.watermarkLogoUrl
          ? dependentData.type !== "OONA" && (
              <IonImg
                className="mdeflex-img-company-watermark"
                src={dependentData.watermarkLogoUrl}
              />
            )
          : dependentData.type !== "OONA" &&
            !IS_DEMO && (
              <CardLogo className="mdeflex-img-company-watermark placeholder" />
            )}
      </div>
      <div className="copy-member-id-card-info">
        <div className="copy-member-cntnr">
          <IonLabel
            className={
              dependentData.type === "OONA"
                ? "copy-member-id oona"
                : "copy-member-id"
            }
          >
            {isOona
              ? formatCardNumberSpace(String(dependentData?.card_number))
              : maskNumber(String(dependentData?.card_number))}
          </IonLabel>
          <IonLabel className="copy-member-id-name dependent-name">
            {dependentData?.name.toUpperCase()}
          </IonLabel>
        </div>
        <IonLabel className="copy-member-id-name mn-ellipsis">
          {dependentData.type === "OONA" ? "" : dependentData?.accountName}
        </IonLabel>
        {dependentData.type === "OONA" && (
          <IonLabel
            className={`copy-member-id-name mn-ellipsis principal ${
              dependentData.type === "OONA" ? "oona" : ""
            }`}
          >
            {`PRINCIPAL: ${dependentData.principalName?.toUpperCase()}`}
          </IonLabel>
        )}
      </div>
    </div>
  );
};

export default MemberCard;

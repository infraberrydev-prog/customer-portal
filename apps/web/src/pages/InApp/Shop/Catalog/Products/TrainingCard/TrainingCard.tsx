import "./TrainingCard.scss";
import { IonIcon, IonImg } from "@ionic/react";
import { arrowForward } from "ionicons/icons";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useReferralsStore } from "pages/InApp/Shop/store";
import genericTrainingImgDesktop from "assets/genericPNG/generic-training-img-desktop-1.png";
import genericTrainingImgMobile from "assets/genericPNG/generic-training-img-mobile-1.png";
import ShopCodeDialog from "./ShopCodeDialog/ShopCodeDialog";

const TrainingCard = ({ logo }: { logo: string }) => {
  const breakpoint = useBreakpoint();
  const { hasCode } = useReferralsStore();
  const { showDialog } = useMNDialogStore();
  const trainingImg = breakpoint === "laptop" ? genericTrainingImgDesktop : genericTrainingImgMobile;
  const supportEmail = "mediflex_contactus@medilink.com";   // TODO: await BE adjustment on phase 2

  return (
    <div className={`training-card ${breakpoint}`}>
      <div className={`contents mn-card`}>
        <div className={`mn-flex column contents-details ${breakpoint}`}>
          <div className="logo-wrapper">
            <IonImg className="logo" src={logo}/>
          </div>          
          <div className={`mn-text desc text ${breakpoint}`}>
            Become an advocate of accessible health. Sign up now!
          </div>
          <MNButton
            className={`training-btn ${breakpoint}`}
            onClick={() => {
              showDialog({
                dialogComponent: <ShopCodeDialog />,
                hideCloseBtn: false,
              });
            }}
          >
            <div className="training-btn-content">
              {hasCode 
                ? "Enter Shop Code" 
                : "Request Training"
              }
              <IonIcon src={arrowForward} />
            </div>
          </MNButton>
          <div className={`mn-text desc email ${breakpoint}`}>
            For more info contact <b>{supportEmail}</b>
          </div>
        </div>
        <IonImg src={trainingImg} className={`img-wrapper ${breakpoint}`} />
      </div>
    </div>
  );
};
export default TrainingCard;
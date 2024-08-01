import { IonButton, IonIcon, IonSkeletonText } from "@ionic/react";
import { useHeaderStore } from "../../../stores/global/header";
import "./MNBreadcrumbs.scss";
import { useNavigateAnimation } from "../../../utils/hooks/useNavigateAnimation";
import { chevronForward } from "ionicons/icons";

const MNBreadcrumbs = () => {
  const { breadcrumbsItems } = useHeaderStore();
  const { goTo } = useNavigateAnimation();

  return breadcrumbsItems ? (
    <div className="mn-breadcrumbs">
      {breadcrumbsItems.map((item, index) => {
        return (
          <div className="mn-breadcrumbs-ctnr" key={index}>
            <IonButton
              className="breadcrumbs-item-btn ion-no-padding ion-no-margin"
              mode="ios"
              fill="outline"
              key={index}
              onClick={() => {
                goTo(item.url, -1);
              }}
            >
              <span className={`${index === 0 ? "item-main" : "sub-item"}`}>
                {item.text}
              </span>
            </IonButton>
            {breadcrumbsItems.length !== index + 1 && (
              <IonIcon src={chevronForward} />
            )}
          </div>
        );
      })}
    </div>
  ) : (
    <IonSkeletonText style={{ borderRadius: "8px" }} />
  );
};

export default MNBreadcrumbs;

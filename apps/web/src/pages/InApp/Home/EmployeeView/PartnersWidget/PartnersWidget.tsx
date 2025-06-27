import { IonIcon, IonLabel } from "@ionic/react";
import "./PartnersWidget.scss";

import { useBreakpoint } from "utils/global";
import { MNButton } from "../../../../../components/MNButton/MNButton";
import { arrowForward } from "ionicons/icons";
import { useQuery } from "@tanstack/react-query";
import { useNavigateAnimation } from "../../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../../routes/constants/routes";
import { getMerchantPartners } from "../../../../../services/merchants";
import Card from "./Card/Card";

const PartnersWidget = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();

  const { data: merchants } = useQuery({
    queryKey: ["GET_MERCHANT_PARTNERS"],
    queryFn: async () => {
      const fetchData = await getMerchantPartners({});
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  // console.log("merchants --- ", merchants);
  return (
    <div className={`partner-widget ${breakpoint}`}>
      <div className="partner-title-forward mn-flex item-center between">
        <IonLabel className="partner-title mn-font-lg dark bold">
          Check out our Merchant Partners
        </IonLabel>
        <MNButton
          fill="clear"
          className="forward-btn ion-no-margin ion-no-padding"
          onClick={() => {
            goTo(ROUTES_URL.products.index);
          }}
        >
          <IonLabel className="partner-btn-lbl mn-font-m primary">
            View All
          </IonLabel>
          <IonIcon src={arrowForward} color="primary" />
        </MNButton>
      </div>

      <div className="partner-cards">
        {(merchants || []).slice(0, 4).map((merchant, index: number) => {
          return (
            <Card
              key={index}
              logoUrl={merchant.logoUrl}
              name={merchant.name}
              category={merchant.category}
              handleOnClick={() => {
                console.log("avail -- merchant -- ", merchant);
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default PartnersWidget;

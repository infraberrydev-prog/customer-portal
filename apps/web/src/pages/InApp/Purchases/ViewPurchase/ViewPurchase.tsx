import MNContainer from "components/MNContainer/MNContainer";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { ProductBenefits } from "pages/InApp/Shop";
import { BenefitsParams } from "types/Shop/catalog";

import PurchaseDetails from "./components/PurchaseDetails/PurchaseDetails";

import "./ViewPurchase.scss";

const ViewPurchase = () => {
  // TODO: id for integration
  // const { id } = useParams();

  return (
    <MNPageNavAnimation>
      <MNContainer className="view-purchase-container" backBtn>
        <PurchaseDetails />

        <ProductBenefits
          title="MyWellness+ benefits:"
          benefits={
            [
              {
                id: "1",
                description: "Laboratory Tests",
              },
              {
                id: "2",
                description: "Imaging Service",
              },
              {
                id: "3",
                description: "Special Examinations",
              },
              {
                id: "4",
                description: "Added Perks",
              },
            ] as BenefitsParams[]
          }
        />
      </MNContainer>
    </MNPageNavAnimation>
  );
};

export default ViewPurchase;

import { isEmpty } from "lodash";
import { useParams } from "react-router-dom";

import MNContainer from "components/MNContainer/MNContainer";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { ProductBenefits } from "pages/InApp/Shop";

import PurchaseDetails from "./components/PurchaseDetails/PurchaseDetails";
import { usePurchaseDetails } from "./hooks/usePurchaseDetails";

import "./ViewPurchase.scss";

const ViewPurchase = () => {
  const { id } = useParams();
  const { data, isFetching } = usePurchaseDetails(id ?? "");

  const renderContent = () => {
    if (isEmpty(data)) return <>No data</>;

    return (
      <>
        <PurchaseDetails data={data} />

        <ProductBenefits
          title={`${data.productName} benefits:`}
          benefits={data.benefits}
        />
      </>
    );
  };

  return (
    <MNPageNavAnimation>
      <MNContainer
        className="view-purchase-container"
        backBtn
        isLoading={isFetching}
      >
        {renderContent()}
      </MNContainer>
    </MNPageNavAnimation>
  );
};

export default ViewPurchase;

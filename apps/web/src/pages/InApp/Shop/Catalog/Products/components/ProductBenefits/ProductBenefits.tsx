import { isEmpty } from "lodash";

import MNPanel from "components/MNPanel/MNPanel";
import { BenefitsParams } from "types/Shop/catalog";
import { useBreakpoint } from "utils/global";

import "./ProductBenefits.scss";

type Props = {
  benefits: BenefitsParams[];
  title: string;
  className?: string;
};

const ProductBenefits = ({ benefits, title, className }: Props) => {
  const breakpoint = useBreakpoint();

  if (isEmpty(benefits)) {
    return <></>;
  }

  return (
    <MNPanel className="product-benefits-container">
      <div className={`product-benefits ${className || ""} ${breakpoint}`}>
        <span className="title">{title}</span>
        <div className="contents">
          {benefits.map((benefit, index) => {
            if (!benefit?.description) return <></>;

            return (
              <li key={index} className="benefits-section">
                <ol className="benefit">{benefit.description}</ol>
              </li>
            );
          })}
        </div>
      </div>
    </MNPanel>
  );
};

export default ProductBenefits;

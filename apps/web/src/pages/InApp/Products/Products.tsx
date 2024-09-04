
import "./Products.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";

import { useEffect } from "react";
import ROUTES_URL from "routes/constants/routes";
import { useHeaderStore } from "stores/global/header";
import MerchantsWidget from "./MerchantsWidget/MerchantsWidget";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.products.index, text: "Products" },
];

const Products = () => {
  const breakpoint = useBreakpoint();
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);


  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="product-contents">
          <MNBreadcrumbs />
          <p className="product-subtitle">Browse our merchants below.</p>
          <div className={`products-ctn ${breakpoint}`}>
            <MerchantsWidget />
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Products;

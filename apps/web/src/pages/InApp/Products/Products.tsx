import { useEffect } from "react";
import ROUTES_URL from "routes/constants/routes";
import { useHeaderStore } from "stores/global/header";
import "./Products.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";
import TransactionTable from "./TransactionTable/TransactionTable";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.products.index, text: "Products" },
];
const Products = () => {
  const { setBreadcrumbsItems } = useHeaderStore();
  const breakpoint = useBreakpoint();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <MNBreadcrumbs />
        <div className="products-page">
          <TransactionTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Products;

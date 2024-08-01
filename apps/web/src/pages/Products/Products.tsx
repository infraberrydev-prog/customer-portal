import { useEffect } from "react";
import ROUTES_URL from "../../routes/constants/routes";
import { useHeaderStore } from "../../stores/global/header";
import "./Products.scss";
import MNPageNavAnimation from "../../components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "../../components/forms/MNBreadcrumbs/MNBreadcrumbs";

const BREADCRUMBS_ITEMS = [{ url: ROUTES_URL.products.index, text: "Products" }];
const Products = () => {
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  return (
    <MNPageNavAnimation>
      <MNBreadcrumbs />
      <div className="products-page">
      </div>
    </MNPageNavAnimation>
  );
};

export default Products;

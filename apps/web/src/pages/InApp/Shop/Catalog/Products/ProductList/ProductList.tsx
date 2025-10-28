import "./ProductList.scss";
import { useBreakpoint } from "utils/global";
import { IonImg } from "@ionic/react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { formatCurrency } from "utils/lib/common";
import ROUTES_URL from "routes/constants/routes";

interface ProductDetails {
  url: string;
  label: string;
  price: number;
  description: string;
  image: string;
  benefits: string[];
}

export interface BrandDetails {
  name: string;
  quantity: number;
  status: string;
  logo: string;
  products: ProductDetails[];
}

const ProductList = ({ 
  products
}:{ 
  products: BrandDetails 
}) => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();

  return (
    <div className={`product-list-items ${breakpoint} ${products?.status === "locked" ? "locked" : ""}`}>
      {products?.products.map((product, index) => (
      <div
        className={`mn-flex product ${breakpoint}`}
        key={index}
        onClick={() => {
        goTo(
          ROUTES_URL.shop.viewProduct
            .replace(":id1", products.name)
            .replace(":id2", product.url)
          );
        }}
      >
        <div className="product-img-wrapper">
          <IonImg src={product.image} className="product-img" />
        </div>
        <div className={`mn-flex column product-details ${breakpoint}`}>                    
          <div className="product-price">{formatCurrency(String(product.price))}</div>
          <div className="product-name">{product.label}</div>
          <div className="product-description">{product.description}</div>
        </div>
      </div>
    ))}
    </div>
  );
};
  
export default ProductList;
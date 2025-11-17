import "./ViewProductList.scss";
import { useBreakpoint } from "utils/global";
import { IonImg } from "@ionic/react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { isEmpty } from "lodash";
import { formatCurrency, isValidImageUrl } from "utils/lib/common";
import { ProductList } from "types/Shop/catalog";
import ROUTES_URL from "routes/constants/routes";
import NoProductImg from "assets/no-product.png";
import { useSelectedBrandStore } from "../../Brands/store";

interface ProductDetails {    // TODO: remove once updatedBrandsList can be removed
  url: string;
  label: string;
  price: number;
  description: string;
  image: string;
  benefits: string[];
}

export interface BrandDetails {   // TODO: remove once updatedBrandsList can be removed
  name: string;
  quantity: number;
  status: string;
  logo: string;
  products: ProductDetails[];
}

const ViewProductList = ({ 
  products,
  isUnlocked,
  type="list",
}:{ 
  products: ProductList[],
  isUnlocked: boolean,
  type?: "list" | "related",
}) => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { selectedProductList, setRelatedProducts } = useSelectedBrandStore();

  return (
    <div className={`product-list-items ${breakpoint} ${type}`}>
      {products?.map((product, index) => (
        <div
          className={`mn-flex product ${breakpoint} ${isUnlocked ? "" : "locked"}`}
          key={index}
          onClick={() => {
            const relatedProducts = selectedProductList?.filter(     // TO DO: Replace with "covered cases" from api response
              (otherproduct) => otherproduct.id !== product.id
            );
            setRelatedProducts(relatedProducts);
            goTo(
              ROUTES_URL.shop.viewProduct
                .replace(":id1", product.catalogId)
                .replace(":id2", product.id)
            );
          }}
        >
          {!isEmpty(product.imageUrl) ? (
            <div className="product-img-wrapper">
              <IonImg 
                src={isValidImageUrl(product.imageUrl) ? product.imageUrl : NoProductImg}
                className="product-img" 
              />
            </div>
          ):(
            <div className="product-img-wrapper">
              <IonImg src={NoProductImg} className="product-img" />
            </div>
          )}
          <div className={`mn-flex column product-details ${breakpoint}`}>                    
            <div className="product-price">{formatCurrency(String(product.unit_price))}</div>
            <div className="product-name">{product.name}</div>
            <div className="product-description">{product.description}</div>
          </div>
        </div>        
      ))}
    </div>
  );
};
  
export default ViewProductList;
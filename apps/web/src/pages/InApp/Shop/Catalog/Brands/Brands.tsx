import { ArrowRight } from "assets/index";
import "./Brands.scss";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

interface Brand {
  name: string;
  quantity: number;
  status: string;
}

interface BrandsProps {
  data: Brand[];
  searchValue?: string;
}

const Brands = ({ data }: BrandsProps) => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
console.log("data: ", data);
  return (
    <div className="brands-list">
      <div className="mn-flex column brands-list-ctnr">
        {data.map((brand, index) => (
          <div
            className={`mn-flex row between brands-list-body item-center ${breakpoint}`}
            key={index}
          >
            <div className={`mn-flex column brand-details ${breakpoint}`}>
              <div className={`brand-name ${breakpoint}`}>{brand.name}</div>
              <div
                className={`brand-qty ${breakpoint}`}
              >{`${brand.quantity} Products`}</div>
            </div>

            {brand.status === "active" ? (
              <ArrowRight 
                onClick={() => {
                  goTo(ROUTES_URL.shop.viewBrand.replace(":id", brand.name));
                }}
              />
            ) : (
              <div 
                className={`unlock-text ${breakpoint}`}
                onClick={() => {
                  goTo(ROUTES_URL.shop.viewBrand.replace(":id", brand.name));
                }}
              >
                Unlock now
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;

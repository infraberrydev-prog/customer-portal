import { ArrowRight } from "assets/index";
import "./Brands.scss";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { Catalog } from "types/Shop/catalog";
import { useReferralsStore } from "../../store";

interface BrandsProps {
  data: Catalog[];
}

const Brands = ({ data }: BrandsProps) => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { setSelectedBrand } = useReferralsStore();

  return (
    <div className="brands-list">
      <div className="mn-flex column brands-list-ctnr">
        {data.map((brand) => (
          <div
            className={`mn-flex row between brands-list-body item-center ${breakpoint}`}
            key={brand.id}
            onClick={() => {
              setSelectedBrand(brand);
              goTo(ROUTES_URL.shop.viewBrand.replace(":id", brand.name));
            }}
          >
            <div className={`mn-flex column brand-details ${breakpoint}`}>
              <div className={`brand-name ${breakpoint}`}>{brand.name}</div>
              <div
                className={`brand-qty ${breakpoint}`}
              >{`${brand.productCount} Products`}</div>
            </div>

            {brand.isUnlocked ? (
              <div className="brand-arrow-icon">
                <ArrowRight />
              </div>
            ) : (
              <div className={`unlock-text ${breakpoint}`}>Unlock now</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;

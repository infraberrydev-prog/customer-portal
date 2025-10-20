import { ArrowRight } from "assets/index";
import "./Brands.scss";
import { useBreakpoint } from "utils/global";

const brandsList = [
  { name: "MetroDental", quantity: 3, status: "locked" },
  { name: "MyHealth", quantity: 6, status: "active" },
  { name: "Maxicare", quantity: 2, status: "active" },
];

const Brands = () => {
  const breakpoint = useBreakpoint();
  return (
    <div className="brands-list">
      <div className="mn-flex column brands-list-ctnr">
        {brandsList.map((brand, index) => (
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
              <ArrowRight />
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

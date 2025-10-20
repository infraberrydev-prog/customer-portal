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
            <div className="mn-flex column gap-4">
              <div className="brand-name">{brand.name}</div>
              <div className="brand-qty">{`${brand.quantity} Products`}</div>
            </div>

            {brand.status === "active" ? (
              <ArrowRight />
            ) : (
              <div className="unlock-text">Unlock now</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;

import { IonSearchbar } from "@ionic/react";
import "./Catalog.scss";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { DEFAULT_MAX } from "utils/lib/validations";
import MNDataTableFilterV2, {
  iCategoryType,
} from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { useBreakpoint } from "utils/global";
import Brands from "./Brands/Brands";

const statusType = [
  {
    categoryFilterLabel: "Status",
    categoriesCheck: [
      {
        label: `Active`,
        name: "active",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Locked`,
        name: "locked",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
] as iCategoryType[];

const sortAlpha = [
  { label: "Alphabetical A-Z", value: "a-z" },
  { label: "Alphabetical Z-A", value: "z-a" },
];

const Catalog = () => {
  const { searchValue, handleSetSearchValue } = useMNTableUtil();
  const breakpoint = useBreakpoint();

  return (
    <div className={`catalog-page`}>
      <div className="mn-flex column gap-24">
        <div className={`mn-flex catalog-search-filter ${breakpoint}`}>
          <IonSearchbar
            placeholder="Search"
            className={`mn-search-input ${breakpoint}`}
            onIonChange={({ detail: { value } }) =>
              handleSetSearchValue(value ?? "")
            }
            value={searchValue}
            maxlength={DEFAULT_MAX}
          />
          <MNDataTableFilterV2
            topChkBoxList={statusType}
            sortOptions={sortAlpha}
            onFilterSubmitted={() => {}}
            handleSelectedSort={() => {}}
            onResetFilter={() => {}}
            hideDateRange
          />
        </div>
        <Brands />
      </div>
    </div>
  );
};

export default Catalog;

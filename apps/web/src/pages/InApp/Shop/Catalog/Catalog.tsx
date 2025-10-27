import { IonSearchbar } from "@ionic/react";
import "./Catalog.scss";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { DEFAULT_MAX } from "utils/lib/validations";
import MNDataTableFilterV2, {
  iCategoryType,
} from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { useBreakpoint } from "utils/global";
import Brands from "./Brands/Brands";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
import { NoSearchResult } from "assets/index";
import {
  allowAlphaNumericWithSymbols,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
import { useReferralsStore } from "../store";

// const brandsList = [
//   { name: "MetroDental", quantity: 3, status: "locked" },
//   { name: "MyHealth", quantity: 6, status: "active" },
//   { name: "Maxicare", quantity: 2, status: "active" },
// ];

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
  const { updatedBrandsList } = useReferralsStore();

  const filteredBrands = updatedBrandsList.filter((brand) =>
    brand.name.toLowerCase().includes(searchValue.toLowerCase())
  );
  const hasResults = filteredBrands.length > 0;
  
  return (
    <div className={`catalog-page`}>
      <div className="mn-flex column gap-24">
        <div className={`mn-flex catalog-search-filter ${breakpoint}`}>
          <IonSearchbar
            placeholder="Search"
            className={`mn-search-input ${breakpoint}`}
            onIonInput={({ detail: { value } }) =>
              handleSetSearchValue(value ?? "")
            }
            value={searchValue}
            maxlength={DEFAULT_MAX}
            onKeyDown={allowAlphaNumericWithSymbols}
            onPaste={handlePasteAlphaNumericWithSymbols}
          />
          <MNDataTableFilterV2
            topChkBoxList={statusType}
            sortOptions={sortAlpha}
            onFilterSubmitted={() => {}}
            handleSelectedSort={() => {}}
            onResetFilter={() => {}}
            hideDateRange
            isFormatted
          />
        </div>
        {hasResults ? (
          <Brands data={filteredBrands} />
        ) : (
          <div className="brands-no-results">
            <MNNoResultsAvailable
              icon={<NoSearchResult />}
              text="No results found."
              description="Please adjust your search criteria and filters, then try again."
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;

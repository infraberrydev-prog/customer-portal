import {
  IonSearchbar,
  IonIcon,
  IonSelect,
  IonSelectOption,
  IonLabel,
} from "@ionic/react";
import "./MerchantsWidget.scss";

import { useBreakpoint } from "utils/global";
import MNTableFooterButton from "components/Table/MNTableFooterButton/MNTableFooterButton";
import { useState } from "react";
import Card from "./Card/Card";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { add } from "ionicons/icons";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { ProductsNoDataIcon, SortUpDownArrowIcon } from "assets/index";
import { DEFAULT_MAX } from "utils/lib/validations";

const PRODUCT_LIST = [
  {
    id: 1,
    name: "Metro Dental",
    category: "Dental Service",
    logoUrl: "../src/assets/merchants/metroDental.png",
  },
  {
    id: 2,
    name: "Doctor Anywhere",
    category: "Health Service",
    logoUrl: "../src/assets/merchants/docAnywhere.png",
  },
  {
    id: 3,
    name: "Good Food Community",
    category: "Community",
    logoUrl: "../src/assets/merchants/goodFoodCo.jpg",
  },
  {
    id: 4,
    name: "Southstar Drug",
    category: "Pharmacy",
    logoUrl: "../src/assets/merchants/southstarDrug.png",
  },
  {
    id: 5,
    name: "Metro Dental",
    category: "Dental Service",
    logoUrl: "../src/assets/merchants/metroDental.png",
  },
  {
    id: 6,
    name: "Doctor Anywhere",
    category: "Health Service",
    logoUrl: "../src/assets/merchants/docAnywhere.png",
  },
  {
    id: 7,
    name: "Good Food Community",
    category: "Community",
    logoUrl: "../src/assets/merchants/goodFoodCo.jpg",
  },
  {
    id: 8,
    name: "Southstar Drug",
    category: "Pharmacy",
    logoUrl: "../src/assets/merchants/southstarDrug.png",
  },
];

const MerchantsWidget = () => {
  const breakpoint = useBreakpoint();
  const { searchValue, handleSetSearchValue } = useMNTableUtil();
  const [sort, setSort] = useState("");

  return (
    <div className={`merchant-widget ${breakpoint}`}>
      <div className="merchant-title mn-flex item-center">
        <div className="merchant-search-bar-cntr">
          <IonSearchbar
            placeholder="Search merchant name"
            className="mn-search-input"
            onIonChange={({ detail: { value } }) =>
              handleSetSearchValue(value ?? "")
            }
            value={searchValue}
            maxlength={DEFAULT_MAX}
          />
        </div>
        <IonSelect
          className="sort-selection"
          fill="outline"
          interface="popover"
          interfaceOptions={{
            cssClass: "sort-select-popover",
          }}
          justify="start"
          value={sort}
          onIonChange={({ detail: { value } }) => {
            // console.log("calling internal change --", value);
            setSort(value);
          }}
        >
          <IonLabel className="sort-selection-label" slot="start">
            <SortUpDownArrowIcon />
            Sort
          </IonLabel>
          <IonSelectOption className="sort-select-option" value="DESC">
            Newest to oldest
          </IonSelectOption>
          <IonSelectOption className="sort-select-option" value="ASC">
            Oldest to newest
          </IonSelectOption>
        </IonSelect>
      </div>

      {PRODUCT_LIST.length > 0 ? (
        <div className="merchant-cards">
          {PRODUCT_LIST.map((merchant, index: number) => {
            return (
              <Card
                key={index}
                logoUrl={merchant.logoUrl}
                name={merchant.name}
                category={merchant.category}
                handleOnClick={() => {
                  // console.log("avail -- merchant -- ", merchant);
                  window.open("https://form.jotform.com", "newTab");
                }}
              />
            );
          })}
        </div>
      ) : (
        <MNNoDataAvailable
          icon={<ProductsNoDataIcon />}
          text="No merchant partners are currently available."
        />
      )}

      {PRODUCT_LIST.length > 0 && (
        <div className="merchant-cards-footer">
          <MNTableFooterButton
            btnLabel="Show More"
            icon={<IonIcon src={add} />}
            iconSlot="start"
            handleOnClick={() => {
              // todo: api update here - paginated
              // handleLoadMoreData(merchants);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default MerchantsWidget;

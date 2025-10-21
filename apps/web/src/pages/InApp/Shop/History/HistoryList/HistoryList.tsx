import { IonLabel, IonSpinner } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";

import { MNButton } from "components/MNButton/MNButton";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { getHistoryList, QUERY_KEY } from "services/shop/history";
import { formatCurrency } from "utils/lib/common";

import SearchField from "./SearchField/SearchField";

import "./HistoryList.scss";

import { GiftIcon, NoSearchResult, TagIcon } from "assets/index";

const HistoryList = () => {
  const { handleSetSearchValue, searchValue } = useMNTableUtil();

  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEY.getHistoryList],
    queryFn: async () => {
      const fetchData = await getHistoryList({
        searchValue,
      });
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  // JSX
  const renderList = () => {
    if (isLoading) {
      return (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      );
    }

    if (!data || data.length === 0) {
      if (searchValue) {
        return (
          <div className="mn-flex gap-8 column loa-no-data">
            <MNNoResultsAvailable
              icon={<NoSearchResult />}
              text="No results found."
              description="Please adjust your search criteria and filters, then try again."
            />
          </div>
        );
      }
      return (
        <div className="mn-flex gap-8 column loa-no-data">
          <MNNoDataAvailable
            icon={<NoSearchResult />}
            text="No referral history to display."
          />
        </div>
      );
    }

    return (
      <div className="mn-flex gap-16 column history-card-list">
        {data?.map((item, index) => (
          <MNButton key={index} className="history-card-button" fill="outline">
            <div className="history-card-button-contents">
              <div className="history-card-button-contents__column">
                <IonLabel className="mn-text no-weight-16 bold center-label">
                  {item.orderType === 0 ? <TagIcon /> : <GiftIcon />}{" "}
                  {`${item.refNo}`}
                </IonLabel>
                <IonLabel className="mn-key-text-no-weight regular">
                  {item.brand}
                </IonLabel>
                <IonLabel className="mn-key-text-no-weight regular">
                  {item.recipientName}
                </IonLabel>
                <IonLabel className="mn-key-text-no-weight regular">
                  {item.recipientEmail}
                </IonLabel>
              </div>
              <div className="history-card-button-contents__column item-end">
                <IonLabel
                  className={`mn-status-container ${item.status.toLowerCase()} small`}
                >
                  {item.status}
                </IonLabel>
                <IonLabel className="mn-key-text-no-weight bold text-highlight">
                  {formatCurrency(item.total, false, true)}
                </IonLabel>
              </div>
            </div>
          </MNButton>
        ))}
      </div>
    );
  };

  return (
    <div className="history-list-container">
      <SearchField inputVal={searchValue} onChange={handleSetSearchValue} />

      {renderList()}
    </div>
  );
};

export default HistoryList;

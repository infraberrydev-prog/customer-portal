import { IonLabel, IonSpinner } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";

import { MNButton } from "components/MNButton/MNButton";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import ROUTES_URL from "routes/constants/routes";
import { getHistoryList, QUERY_KEY } from "services/shop/history";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { formatCurrency } from "utils/lib/common";

import ReferenceNumber from "../../components/ReferenceNumber/ReferenceNumber";
import SearchField from "./SearchField/SearchField";

import "./HistoryList.scss";

import { NoSearchResult } from "assets/index";
import { useAuthStore } from "stores/global/auth";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";

const HistoryList = () => {
  const { authUser } = useAuthStore();
  const { handleSetSearchValue, searchValue } = useMNTableUtil();
  const { goTo } = useNavigateAnimation();
  const { validSubDomain, hostNamePrefix } = useSubdomainValidator();

  const memberExternalId = authUser?.profile?.id;

  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEY.getHistoryList, searchValue],
    queryFn: async () => {
      const fetchData = await getHistoryList({
        params: {
          memberExternalId: memberExternalId || "",
          search: searchValue,
          urlHostnameOrigin: validSubDomain ? hostNamePrefix : null, 
        },
      });

      return fetchData ?? null;
    },
    retry: 1,
  });

  const handleRedirectToViewDetails = (id: string) => {
    goTo(ROUTES_URL.shop.historyViewDetails.replace(":id", id));
  };

  // JSX
  const renderList = () => {
    if (isLoading) {
      return (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      );
    }

    if (!data || data.data.length === 0) {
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
        {data?.data.map((item, index) => (
          <MNButton
            key={index}
            className="history-card-button"
            fill="outline"
            onClick={() => {
              handleRedirectToViewDetails(item.referenceNumber);
            }}
          >
            <div className="history-card-button-contents">
              <div className="history-card-button-contents__column">
                <ReferenceNumber
                  refNo={item.referenceNumber}
                  orderType={item.isGift ? 2 : 1}
                  customClass="mn-text no-weight-16 bold no-ellipsis"
                />
                <IonLabel className="mn-key-text-no-weight regular">
                  {item.catalog}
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
                  {formatCurrency(item.total.toString())}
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

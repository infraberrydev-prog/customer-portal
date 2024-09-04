import { useEffect, useMemo } from "react";
import "./TransactionTable.scss";
import { useMNTableUtil } from "../../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import { getHrTransaction } from "services/healthCredits";
import { TransactionsColumns, TransactionsMobileColumns } from "./Columns";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { chevronForwardOutline } from "ionicons/icons";
import MNTableFooterButton from "../../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { TransactionNoDataIcon } from "assets/index";

const TransactionTable = () => {
  const breakpoint = useBreakpoint();
  const {
    dataTable,
    handleSetTableData,
    page,
    handleLoadMoreData,
    searchValue,
    handleSetSearchValue,
  } = useMNTableUtil();

  const filter = useMemo(() => {
    console.info(searchValue);
    return {
      searchValue,
    };
  }, [searchValue]);

  const { data: dummyData } = useQuery({
    queryKey: ["GET_HEALTH_CREDITS"],
    queryFn: async () => {
      const fetchData = await getHrTransaction({ params: filter });
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  useEffect(() => {
    if (dummyData) {
      handleSetTableData(dummyData as []);
    }
  }, [dummyData]);

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={TransactionsColumns} data={dataTable} />
    ) : (
      <MNMobileDataTable columns={TransactionsMobileColumns} data={dataTable} />
    );
  };
  return (
    <div
      className={`hr-transaction-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      {dataTable.length ? (
        <>
          <div className="transaction-title-desc">
            <IonLabel className="transaction-title">Transactions</IonLabel>
            <IonLabel className="transaction-desc">
              View your latest transactions below.
            </IonLabel>
          </div>

          {/* SHOW MORE */}
          <IonSearchbar
            placeholder="Search transaction ID"
            className="mn-search-input"
            onIonChange={({ detail: { value } }) =>
              handleSetSearchValue(value ?? "")
            }
            value={searchValue}
          />
          <RenderTableView />
          <MNTableFooterButton
            btnLabel="View All"
            className="hr-transac-footer-table"
            icon={<IonIcon src={chevronForwardOutline} />}
            iconSlot="start"
            handleOnClick={() => {
              handleLoadMoreData(dummyData);
            }}
          />
        </>
      ) : (
        <MNNoDataAvailable
          icon={<TransactionNoDataIcon />}
          text="No updates are currently available."
        />
      )}
    </div>
  );
};

export default TransactionTable;

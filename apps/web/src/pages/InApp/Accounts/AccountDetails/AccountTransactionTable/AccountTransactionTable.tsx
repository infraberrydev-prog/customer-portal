import { useEffect, useMemo } from "react";
import "./AccountTransactionTable.scss";
import { useMNTableUtil } from "../../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import { getHealthCredits } from "services/healthCredits";
import { TransactionsColumns, TransactionsMobileColumns } from "./Columns";
import MNDataTable from "../../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { add } from "ionicons/icons";
import MNTableFooterButton from "../../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import { DEFAULT_MAX } from "utils/lib/validations";

const AccountTransactionTable = () => {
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
      const fetchData = await getHealthCredits({ params: filter });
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
      className={`account-transaction-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <div className="account-transaction-title-desc">
        <IonLabel className="account-transaction-title">Transactions</IonLabel>
        <IonLabel className="account-transaction-desc">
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
        maxlength={DEFAULT_MAX}
      />
      <RenderTableView />
      <MNTableFooterButton
        btnLabel="Show More"
        icon={<IonIcon src={add} />}
        iconSlot="start"
        handleOnClick={() => {
          handleLoadMoreData(dummyData);
        }}
      />
    </div>
  );
};

export default AccountTransactionTable;

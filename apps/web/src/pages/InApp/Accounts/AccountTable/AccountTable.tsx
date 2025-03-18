import { useEffect, useMemo } from "react";
import "./AccountTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import { getData } from "services/accounts";
import { TransactionsColumns, TransactionsMobileColumns } from "./Columns";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { add } from "ionicons/icons";
import MNTableFooterButton from "../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import { DEFAULT_MAX } from "utils/lib/validations";

const AccountTable = () => {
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
    queryKey: ["GET_ACCOUNTS"],
    queryFn: async () => {
      const fetchData = await getData({ params: filter });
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
      className={`account-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <div className="account-title-desc">
        <IonLabel className="account-desc">
          View your employee accounts below.
        </IonLabel>
      </div>

      {/* SHOW MORE */}
      <IonSearchbar
        placeholder="Search job level or name"
        className="mn-search-input"
        onIonChange={({ detail: { value } }) =>
          handleSetSearchValue(value ?? "")
        }
        value={searchValue}
        maxlength={DEFAULT_MAX}
      />
      <RenderTableView />
      <div className="account-table-footer-text">
        <IonLabel className="account-total-emp">
          Total no. of employees: {100}
        </IonLabel>
        <IonLabel className="account-contact">
          To add an account, contact us at mediflex_contactus@medilink.ph.
        </IonLabel>
      </div>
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

export default AccountTable;

import { useEffect } from "react";
import "./TransactionTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import { getData } from "../../../../services/healthGoals";
import { UserColumns } from "./Columns";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonLabel } from "@ionic/react";
const TransactionTable = () => {
  const { dataTable, handleSetTableData, page, handleLoadMoreData } =
    useMNTableUtil();

  const { data: dummyData } = useQuery({
    queryKey: ["GET_DATA"],
    queryFn: getData,
  });

  useEffect(() => {
    if (dummyData) {
      handleSetTableData(dummyData as []);
    }
  }, [dummyData]);

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  return (
    <div className="transaction-table mn-card secondary mn-bd-color">
      <div className="transaction-title-desc">
        <IonLabel className="transaction-title">Transactions</IonLabel>
        <IonLabel className="transaction-desc">
          View your latest transactions below.
        </IonLabel>
      </div>
      <MNDataTable
        columns={UserColumns}
        data={dataTable}
        enableInfiniteScroll={true}
        handleOnScrollLoadMore={() => {
          handleLoadMoreData(dummyData);
        }}
      />

      {/* SHOW MORE */}
      {/* <MNDataTable columns={UserColumns} data={dataTable} />
      <MNTableFooterButton
        btnLabel="Show More"
        icon={<IonIcon src={add} />}
        iconSlot="start"
        handleOnClick={() => {
          handleLoadMoreData(dummyData);
        }}
      /> */}
    </div>
  );
};

export default TransactionTable;

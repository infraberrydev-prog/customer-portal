import { MobileCustomColumnDef } from "components/Table/MNMobileDataTable/MNMobileDataTable";

interface iListDynamicKey {
  [key: string]: string;
}

interface iMobileRowView<T> {
  columns: MobileCustomColumnDef<T>[];
  row: T;
}
const MNMobileRow = <T,>({ row, columns }: iMobileRowView<T>) => {
  return columns.map((col, i) => {
    const reDefRow = row as iListDynamicKey;
    const key = col.key;
    const isHidden = col.hideLabel;

    return reDefRow[key] ? (
      <div key={i} className="mn-mobile-data-table-item">
        {!isHidden && (
          <div className="mn-mobile-data-label">
            <col.Header />
          </div>
        )}
        <div className="mn-mobile-data-value">
          <col.Cell row={row} />
        </div>
        {col.Actions && (
          <div className="mn-mobile-data-header-menu">
            <col.Actions row={row} />
          </div>
        )}
      </div>
    ) : null;
  });
};

export default MNMobileRow;

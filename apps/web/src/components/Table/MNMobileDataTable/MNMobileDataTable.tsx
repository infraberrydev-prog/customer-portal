import "./MNMobileDataTable.scss";
import { ReactNode } from "react";
import MNMobileRow from "./MNMobileRow/MNMobileRow";

export interface MobileCustomRow<T> {
  row: T;
}
export interface MobileCustomColumnDef<T> {
  Header: () => ReactNode;
  key: string;
  styles?: string;
  hideLabel?: boolean;
  Cell: ({ row }: MobileCustomRow<T>) => ReactNode;
  Actions?: ({ row }: MobileCustomRow<T>) => ReactNode;
}

export interface IMobileListView<T> {
  columns: MobileCustomColumnDef<T>[];
  data: T[];
}

const MNMobileDataTable = <T,>({ columns, data }: IMobileListView<T>) => {

  return (
    <div className="mn-mobile-data-table">
      {(data || []).map((item, index) => {
        return (
          <div key={index} className="mn-mobile-data-table-items">
            <MNMobileRow row={item} columns={columns} />
          </div>
        );
      })}
    </div>
  );
};

export default MNMobileDataTable;

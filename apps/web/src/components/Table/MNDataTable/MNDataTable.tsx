import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  SortingState,
  ColumnDef,
  Row,
} from "@tanstack/react-table";
import "./MNDataTable.scss"; // Import custom SCSS for styling
import {
  IonContent,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
} from "@ionic/react";
import { arrowDown, arrowUp } from "ionicons/icons";

// Define the CustomColumnDef type alias
export type CustomColumnDef<T> = ColumnDef<T> & {
  enableSorting?: boolean;
};

export interface CustomRow<T> {
  row: Row<T>;
}

interface iMNDataTableProps<T> {
  columns: CustomColumnDef<T>[];
  data: T[];
  enableInfiniteScroll?: boolean;
  handleOnScrollLoadMore?: () => void;
}

const MNDataTable = <T,>({
  columns,
  data,
  enableInfiniteScroll,
  handleOnScrollLoadMore,
}: iMNDataTableProps<T>) => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="mn-table-container">
      <IonContent>
        <table className="mn-custom-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={
                      header.column.columnDef.enableSorting !== false
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                    className="mn-header-cell"
                  >
                    <div className="mn-header-label">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getIsSorted() &&
                        header.column.columnDef.enableSorting !== false && (
                          <span>
                            {{
                              asc: (
                                <IonIcon
                                  className="mn-sort-icon"
                                  src={arrowUp}
                                />
                              ),
                              desc: (
                                <IonIcon
                                  className="mn-sort-icon"
                                  src={arrowDown}
                                />
                              ),
                            }[header.column.getIsSorted() as string] ?? null}
                          </span>
                        )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="mn-table-row">
                {row.getVisibleCells().map((cell) => (
                  <td className="mn-table-cell" key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {enableInfiniteScroll && handleOnScrollLoadMore && (
          <IonInfiniteScroll
            position="bottom"
            threshold="0px"
            onIonInfinite={(event: CustomEvent<void>) => {
              console.log("HIT - loadmore");
              handleOnScrollLoadMore();
              setTimeout(
                () => (event.target as HTMLIonInfiniteScrollElement).complete(),
                500
              );
            }}
          >
            <IonInfiniteScrollContent></IonInfiniteScrollContent>
          </IonInfiniteScroll>
        )}
      </IonContent>
    </div>
  );
};

export default MNDataTable;

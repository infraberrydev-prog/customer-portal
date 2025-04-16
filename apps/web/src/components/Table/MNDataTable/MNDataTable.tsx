import { useEffect, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  SortingState,
  ColumnDef,
  Row,
  RowSelectionState,
} from "@tanstack/react-table";
import "./MNDataTable.scss";
import {
  IonButton,
  IonCheckbox,
  IonContent,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonPopover,
  IonSpinner,
} from "@ionic/react";
import { arrowDown, arrowUp, informationCircleOutline } from "ionicons/icons";
import { ValidateRowsOptions } from "../useMNTableUtil";
import { isEmpty, isNull } from "lodash";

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
  enableRowSelection?: boolean;
  handleSelectedRow?: (selectedRow: []) => void;
  isLoading?: boolean;
  validateRowsOptions?: ValidateRowsOptions | null;
  selectedRows?: [] | null;
}

const MNDataTable = <T,>({
  columns,
  data,
  enableInfiniteScroll,
  handleOnScrollLoadMore,
  enableRowSelection,
  handleSelectedRow,
  isLoading,
  validateRowsOptions,
  selectedRows,
}: iMNDataTableProps<T>) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      rowSelection,
    },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableRowSelection: enableRowSelection,
  });
  useEffect(() => {
    if (handleSelectedRow && enableRowSelection) {
      handleSelectedRow(data.filter((_, index) => rowSelection[index]) as []);
    }
  }, [rowSelection, handleSelectedRow, data, enableRowSelection]);

  useEffect(() => {
    if (
      enableRowSelection &&
      !selectedRows &&
      isNull(selectedRows) &&
      !isEmpty(rowSelection)
    ) {
      setRowSelection({});
    }
  }, [selectedRows, enableRowSelection]);

  const renderTable = () => {
    return isLoading ? (
      <div className="mn-table-loading">
        <IonSpinner color={"primary"} />
      </div>
    ) : (
      <>
        <table className="mn-custom-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {enableRowSelection && (
                  <th className="mn-header-cell">
                    <IonCheckbox
                      className={`mn-table-checkbox`}
                      mode="md"
                      checked={
                        table && rowSelection && table.getIsAllRowsSelected()
                      }
                      onIonChange={table.getToggleAllRowsSelectedHandler()}
                      role="mn-checkbox"
                      labelPlacement="end"
                    />
                  </th>
                )}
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
            {table.getRowModel().rows.map((row) => {
              return (
                <tr
                  key={row.id}
                  className={`mn-table-row ${
                    table && rowSelection && row.getIsSelected() && "selected"
                  }`}
                >
                  {enableRowSelection && (
                    <td className="mn-table-cell">
                      <IonCheckbox
                        className={`mn-table-checkbox`}
                        mode="md"
                        checked={table && rowSelection && row.getIsSelected()}
                        onIonChange={
                          table &&
                          rowSelection &&
                          row.getToggleSelectedHandler()
                        }
                        role="mn-checkbox"
                        labelPlacement="end"
                      />
                    </td>
                  )}
                  {row.getVisibleCells().map((cell) => (
                    <td className="mn-table-cell" key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </>
    );
  };
  return (
    <div className="mn-table-cntr-label">
      <div className="mn-table-rows-tooltip">
        {rowSelection && Object.entries(rowSelection).length !== 0 && (
          <div className="mn-row-counter">{`(${
            Object.entries(rowSelection).length
          }) selected rows`}</div>
        )}
        {validateRowsOptions &&
          !isEmpty(validateRowsOptions) &&
          !validateRowsOptions.allowed && (
            <>
              <IonButton
                id="hover-trigger"
                fill="clear"
                color={"warning"}
                className="mn-table-tooltip-btn ion-no-padding ion-no-margin"
              >
                <IonIcon
                  className="mn-tooltip-icon"
                  color={"warning"}
                  src={informationCircleOutline}
                />
              </IonButton>
              <IonPopover
                mode="ios"
                className="mn-dt-tooltip-popover"
                trigger="hover-trigger"
                triggerAction="hover"
                arrow={true}
              >
                <div
                  className="ion-padding"
                  dangerouslySetInnerHTML={{
                    __html: validateRowsOptions?.message,
                  }}
                />
              </IonPopover>
            </>
          )}
      </div>
      <div className="mn-table-container">
        {enableInfiniteScroll && handleOnScrollLoadMore ? (
          <IonContent>
            {renderTable()}
            {enableInfiniteScroll && handleOnScrollLoadMore && (
              <IonInfiniteScroll
                position="bottom"
                threshold="0px"
                onIonInfinite={(event: CustomEvent<void>) => {
                  handleOnScrollLoadMore();
                  setTimeout(
                    () =>
                      (event.target as HTMLIonInfiniteScrollElement).complete(),
                    500
                  );
                }}
              >
                <IonInfiniteScrollContent></IonInfiniteScrollContent>
              </IonInfiniteScroll>
            )}
          </IonContent>
        ) : (
          // todo: revisit this, fit to height, ion-content has not fit-height, due to if has infiniteScroll needs to be wrap inside ionContent
          renderTable()
        )}
      </div>
    </div>
  );
};

export default MNDataTable;

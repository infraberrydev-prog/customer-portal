import { cloneDeep } from "lodash";
import { useState } from "react";

export const DEFAULT_TABLE_ITEMS = 5;

// interface iMNDataTable<T> {
//   data: T[];
// }

export const useMNTableUtil = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const [dataTable, setDataTable] = useState<[]>([]);
  const [totalNumber, setTotalNumber] = useState<null | number>(null);
  const [page, setPage] = useState<number>(1);
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const handleSetSearchValue = (value: string) => {
    setSearchValue(value);
    setPage(1);
  };

  const handleSetPage = (value: number) => {
    setPage(value);
  };

  const handleClearTable = () => {
    setPage(1);
    setSearchValue("");
  };

  const handleSetTotalNumber = (value: number) => {
    setTotalNumber(value);
  };

  const handleSetTableData = (data: []) => {
    const cloneData = cloneDeep(data);
    const splicedData = cloneData.splice(0, DEFAULT_TABLE_ITEMS) as [];
    setDataTable(splicedData);
  };

  const handleLoadMoreData = (data: []) => {
    const nextPage = page + 1;
    const startIndex = page * 5; // 5 - totalNumber of pages
    const endIndex = startIndex + DEFAULT_TABLE_ITEMS;
    if (startIndex < data.length) {
      setDataTable(
        (prevData) => [...prevData, ...data.slice(startIndex, endIndex)] as []
      );
      setPage(nextPage);
    }
  };

  const getSelectedRows = () => {
    return dataTable.filter((_, index) => rowSelection[index]);
  };

  return {
    searchValue,
    handleSetSearchValue,

    page,
    handleSetPage,
    totalNumber,
    handleSetTotalNumber,

    handleClearTable,

    dataTable,
    handleSetTableData,

    handleLoadMoreData,

    rowSelection,
    setRowSelection,
    getSelectedRows,
  };
};

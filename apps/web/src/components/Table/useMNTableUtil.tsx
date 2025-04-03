import { cloneDeep } from "lodash";
import { useCallback, useState } from "react";

export const DEFAULT_TABLE_ITEMS = 10; // todo: make api base in the future default as 10 now

export interface ValidateRowsOptions {
  allowed: boolean;
  message: string;
}

export const useMNTableUtil = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const [dataTable, setDataTable] = useState<[]>([]);
  const [totalNumber, setTotalNumber] = useState<null | number>(null);
  const [page, setPage] = useState<number>(1);
  const [selectedRows, setSelectedRows] = useState<[]>([]);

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
  const handleRowSelection = useCallback((selected: []) => {
    setSelectedRows(selected);
  }, []);

  console.log("UTIL -- selectedRows -- ", selectedRows);

  const validateSelectedRows = () => {
    // todo logic here
    return {
      allowed: false,
      message:
        "Only Inactive members can be deleted. If you wish to delete an Active and Enrolled member's data, kindly email us at mediflex_contactus@medilink.ph.",
    };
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

    selectedRows,
    handleRowSelection,

    validateSelectedRows,
  };
};

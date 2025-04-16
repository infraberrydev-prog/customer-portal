import { cloneDeep, filter, isEmpty } from "lodash";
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
  const [selectedRows, setSelectedRows] = useState<[] | null>(null);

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
    setSelectedRows(selected && !isEmpty(selected) ? selected : null);
  }, []);

  const validateSelectedRows = useCallback(
    ({
      fieldName,
      acceptedValue,
      message,
    }: {
      fieldName: string;
      acceptedValue: string;
      message: string;
    }): ValidateRowsOptions | null => {
      if (isEmpty(selectedRows)) return null;

      const hasInvalid = !isEmpty(
        filter(selectedRows, (row) => {
          return row[fieldName] !== acceptedValue;
        })
      );
      return {
        allowed: !hasInvalid,
        message,
      };
    },
    [selectedRows]
  );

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

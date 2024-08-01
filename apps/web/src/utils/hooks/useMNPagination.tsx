import { useState } from "react";

export const useMNPagination = () => {
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [page, setPage] = useState<number>(1);

  const handleSetPage = (value: number) => {
    setPage(value);
  };

  const handleCleanUp = () => {
    setPage(1);
  };

  const handleSetTotalPages = (value: number) => {
    setTotalPages(value);
  };

  const handleNextPage = () => {
    setPage(page + 1);
  };

  const handlePrevPage = () => {
    setPage(page - 1);
  };

  const handPageClick = (value: number) => {
    setPage(value);
  };
  return {
    page,
    totalPages,

    handleSetPage,
    handPageClick,
    handleSetTotalPages,
    handleNextPage,
    handlePrevPage,

    handleCleanUp,
  };
};

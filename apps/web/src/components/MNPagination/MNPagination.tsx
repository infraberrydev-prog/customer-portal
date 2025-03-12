import React, { memo } from "react";
import { IonButton, IonToolbar, IonButtons, IonIcon } from "@ionic/react";
import { arrowBack, arrowForward } from "ionicons/icons";

import "./MNPagination.scss";
import { useBreakpoint } from "utils/global";

interface MNPaginationProps {
  currentPage: number;
  totalPages: number;
  totalRows: number;
  onNextPage: () => void;
  onPrevPage: () => void;
  onPageClick: (pageNum: number) => void;
  displayPerPage?: number;
}

const MNPagination: React.FC<MNPaginationProps> = ({
  currentPage,
  totalPages,
  totalRows,
  onNextPage,
  onPrevPage,
  onPageClick,
  displayPerPage = 5,
}) => {
  const getPageNumbers = (
    currentPage: number,
    totalPages: number,
    displayRange: number
  ): (number | null)[] => {
    const pageNumbers: (number | null)[] = [];
    const halfRange = Math.floor(displayRange / 2);

    if (totalPages <= displayRange + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
      return pageNumbers;
    }
    // Always show the first page
    pageNumbers.push(1);

    // Add ellipsis if needed
    if (currentPage > halfRange + 2) {
      pageNumbers.push(null);
    }
    // Calculate start and end of middle pages
    let start = currentPage - 1;
    let end = currentPage + 1;
    if (currentPage <= halfRange + 2) {
      start = 2;
      end = displayRange;
    } else if (currentPage >= totalPages - halfRange) {
      start = totalPages - displayRange + 1;
      end = totalPages - 1;
    }
    // Add middle pages
    for (let i = start; i <= end; i++) {
      pageNumbers.push(i);
    }

    // Add ellipsis if needed
    if (currentPage < totalPages - halfRange) {
      pageNumbers.push(null);
    }

    // Always show the last page
    if (totalPages > 1) {
      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  };

  const breakpoint = useBreakpoint();
  const start = (currentPage - 1) * displayPerPage + 1;
  const end = Math.min(currentPage * displayPerPage, totalRows);
  return (
    <div className="mn-pagination">
      <div className="mn-pagination-showing">
        Showing: {start}-{end} of {totalRows}
      </div>
      <div>
        <IonToolbar className={`mn-pagination-toolbar ${breakpoint}`}>
          <IonButtons slot="start">
            <IonButton
              className="mn-pagination-btn prev ion-no-padding ion-no-margin"
              onClick={onPrevPage}
              disabled={currentPage === 1}
            >
              <IonIcon src={arrowBack} />
            </IonButton>
          </IonButtons>
          <IonButtons>
            {getPageNumbers(currentPage, totalPages, displayPerPage).map(
              (pageNum, index) => {
                return pageNum === null ? (
                  <IonButton
                    className="mn-pagination-btn num dark ion-no-padding ion-no-margin"
                    key={`ellipsis-${index}`}
                    disabled={true}
                  >
                    ...
                  </IonButton>
                ) : (
                  <IonButton
                    key={pageNum}
                    className="mn-pagination-btn num ion-no-padding ion-no-margin"
                    onClick={() => {
                      onPageClick(pageNum);
                    }}
                    fill={currentPage === pageNum ? "solid" : "clear"}
                  >
                    {pageNum}
                  </IonButton>
                );
              }
            )}
          </IonButtons>
          <IonButtons slot="end">
            <IonButton
              className="mn-pagination-btn next ion-no-padding ion-no-margin"
              onClick={onNextPage}
              disabled={currentPage === totalPages}
            >
              <IonIcon src={arrowForward} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </div>
    </div>
  );
};

export default memo(MNPagination);

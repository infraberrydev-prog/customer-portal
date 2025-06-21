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

    if (totalPages <= displayRange + 2) {
      // Show all pages if they fit within the limit (plus first/last)
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
      return pageNumbers;
    }

    pageNumbers.push(1); // Always show first page

    const half = Math.floor(displayRange / 2);
    let start = Math.max(2, currentPage - half);
    let end = Math.min(totalPages - 1, currentPage + half);

    // Adjust bounds if near edges
    if (currentPage <= half + 1) {
      start = 2;
      end = 1 + displayRange;
    } else if (currentPage >= totalPages - half) {
      end = totalPages - 1;
      start = totalPages - displayRange;
    }

    if (start > 2) {
      pageNumbers.push(null); // Left ellipsis
    }

    for (let i = start; i <= end; i++) {
      pageNumbers.push(i);
    }

    if (end < totalPages - 1) {
      pageNumbers.push(null); // Right ellipsis
    }

    pageNumbers.push(totalPages); // Always show last page

    return pageNumbers;
  };

  const breakpoint = useBreakpoint();
  //const start = (currentPage - 1) * displayPerPage + 1;
  const end = Math.min(currentPage * displayPerPage, totalRows);
  return (
    <div className={`mn-pagination ${breakpoint}`}>
      <div className="mn-pagination-showing">
        Showing {(currentPage - 1) * displayPerPage + 1}-{end} of {totalRows}
      </div>
      <div>
        <IonToolbar className={`mn-pagination-toolbar ${breakpoint}`}>
          <IonButtons slot="start">
            <IonButton
              className={`mn-pagination-btn prev ion-no-padding ion-no-margin ${breakpoint}`}
              onClick={onPrevPage}
              disabled={currentPage === 1}
            >
              <IonIcon src={arrowBack} />
            </IonButton>
          </IonButtons>
          <IonButtons>
            {getPageNumbers(currentPage, totalPages, 2).map(
              (pageNum, index) => {
                return pageNum === null ? (
                  <IonButton
                    className={`mn-pagination-btn num dark ion-no-padding ion-no-margin ${breakpoint}`}
                    key={`ellipsis-${index}`}
                    disabled={true}
                  >
                    ...
                  </IonButton>
                ) : (
                  <IonButton
                    key={pageNum}
                    className={`mn-pagination-btn num ion-no-padding ion-no-margin ${breakpoint}`}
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
              className={`mn-pagination-btn next ion-no-padding ion-no-margin ${breakpoint}`}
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

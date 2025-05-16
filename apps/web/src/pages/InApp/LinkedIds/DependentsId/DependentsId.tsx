import { IonLabel, IonSpinner } from "@ionic/react";
import "./DependentsId.scss";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../../../stores/global/auth";
import { getMemberDependents } from "../../../../services/kpp/members";
import { useIdWidgetStore } from "../IdWidget/useIdWidgetStore";
import { RENDER_PAGE_IDS } from "../IdWidget/config";
import { isEmpty } from "lodash";
import IdWidget from "./CardWidget/IdWidget";
import MNPagination from "../../../../components/MNPagination/MNPagination";
import { useMNPagination } from "../../../../utils/hooks/useMNPagination";
import { useEffect, useMemo } from "react";
import { NoIDsIcon } from "../../../../assets";
import { useBreakpoint } from "../../../../utils/global";
import { iDepedentLinkedId } from "../../../../types/User/users";

const DependentsId = () => {
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const {
    page,
    handleSetTotalPages,
    totalPages,
    totalRows,
    handleSetTotalRows,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();

  const { renderPage } = useIdWidgetStore();
  const { data: dependentDataResp, isLoading } = useQuery({
    queryKey: ["GET_MEMBER_DEPENDENTS", authUser?.profile?.id, renderPage],
    queryFn: async () => {
      if (renderPage !== RENDER_PAGE_IDS.dependent) return null;
      const response = await getMemberDependents({
        principalExternalId: authUser?.profile?.id ?? "",
        pageNumber: 1,
        displayPerPage: 10,
      });
      return response?.data?.linkedIds ?? ([] as iDepedentLinkedId[]);
    },
    retry: 1,
  });

  console.log("dependentDataResp ---- ", dependentDataResp);

  useEffect(() => {
    if (dependentDataResp && dependentDataResp.length) {
      handleSetTotalRows(dependentDataResp.length);
      handleSetTotalPages(Math.ceil(dependentDataResp.length / 3));
    }
  }, [dependentDataResp, breakpoint]);

  if (renderPage !== RENDER_PAGE_IDS.dependent) return;

  // !note: FE handle this -> Ask BE to Refactor their API
  const paginatedIds = useMemo(() => {
    return dependentDataResp && !isEmpty(dependentDataResp)
      ? dependentDataResp.slice((page - 1) * 3, page * 3)
      : [];
  }, [page, dependentDataResp]);

  return (
    <div className={`di-slide-container ${breakpoint}`}>
      <IonLabel className="di-title">Dependent IDs</IonLabel>
      {isLoading ? (
        <div className="di-loading-spinner">
          <IonSpinner color={"primary"} />
        </div>
      ) : !isLoading && !isEmpty(paginatedIds) ? (
        <IdWidget cards={paginatedIds} />
      ) : (
        <div className={`no-ids ${breakpoint}`}>
          <NoIDsIcon className="no-ids-image" />
          <IonLabel className="no-ids-label">No Linked Dependents ID</IonLabel>
        </div>
      )}
      {!isEmpty(paginatedIds) ? (
        <MNPagination
          totalRows={totalRows}
          currentPage={page ?? 1}
          totalPages={totalPages || 1}
          onNextPage={handleNextPage}
          onPrevPage={handlePrevPage}
          onPageClick={handPageClick}
          displayPerPage={3}
        />
      ) : (
        <></>
      )}
    </div>
  );
};

export default DependentsId;

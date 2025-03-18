import { useEffect, useMemo } from "react";
import { MNButton } from "components/MNButton/MNButton";
import "./HealthConfigTable.scss";
import { useMNTableUtil } from "../../../../components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import { getData } from "services/healthConfiguration";
import { TransactionsColumns, TransactionsMobileColumns } from "./Columns";
import MNDataTable from "../../../../components/Table/MNDataTable/MNDataTable";
import { IonIcon, IonLabel, IonSearchbar } from "@ionic/react";
import { add } from "ionicons/icons";
import ROUTES_URL from "routes/constants/routes";
import MNTableFooterButton from "../../../../components/Table/MNTableFooterButton/MNTableFooterButton";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMNDialogStore } from "components/MNDialog/store";
import HealthConfigDialog from "../HealthConfigDialog/HealthConfigDialog";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { SettingNoDataIcon } from "assets/index";
import { DEFAULT_MAX } from "utils/lib/validations";

const HealthConfigTable = () => {
  const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const {
    dataTable,
    handleSetTableData,
    page,
    handleLoadMoreData,
    searchValue,
    handleSetSearchValue,
  } = useMNTableUtil();

  const filter = useMemo(() => {
    console.info(searchValue);
    return {
      searchValue,
    };
  }, [searchValue]);

  const { data: dummyData } = useQuery({
    queryKey: ["GET_HEALTH_CONFIGURATION"],
    queryFn: async () => {
      const fetchData = await getData({ params: filter });
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  useEffect(() => {
    if (dummyData) {
      handleSetTableData(dummyData as []);
    }
  }, [dummyData]);

  const onConfirm = () => {
    console.info("Confirm dialog");
    showToast("success", {
      message: "Health Configuration has been submitted",
    });
  };

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={TransactionsColumns} data={dataTable} />
    ) : (
      <MNMobileDataTable columns={TransactionsMobileColumns} data={dataTable} />
    );
  };
  return (
    <div
      className={`health-config-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      {/* SHOW MORE */}
      <div className="health-config-table-header">
        <IonSearchbar
          placeholder="Search job level or name"
          className="mn-search-input"
          onIonChange={({ detail: { value } }) =>
            handleSetSearchValue(value ?? "")
          }
          value={searchValue}
          maxlength={DEFAULT_MAX}
        />
        <div className="hc-action-btn">
          <MNButton onClick={() => goTo(ROUTES_URL.healthConfig.setup)}>
            <IonIcon src={add} />
            Set-up Health Configuration
          </MNButton>

          <MNButton
            fill="outline"
            color="primary"
            onClick={() => {
              showDialog({
                dialogComponent: <HealthConfigDialog setConfirm={onConfirm} />,
                hideCloseBtn: true,
              });
            }}
          >
            Submit
          </MNButton>
        </div>
      </div>
      {dummyData?.length ? (
        <>
          <RenderTableView />
          <div className="health-config-table-footer-text">
            <IonLabel className="health-config-contact">
              To update your Health Configuration, contact us at
              mediflex_contactus@medilink.ph.
            </IonLabel>
          </div>
          <MNTableFooterButton
            btnLabel="Show More"
            icon={<IonIcon src={add} />}
            iconSlot="start"
            handleOnClick={() => {
              handleLoadMoreData(dummyData);
            }}
          />
        </>
      ) : (
        <MNNoDataAvailable
          icon={<SettingNoDataIcon />}
          text="No job roles are available at the moment."
          description="Once you setup your Health Configurarion, they will appear here."
        />
      )}
    </div>
  );
};

export default HealthConfigTable;

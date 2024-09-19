import { useEffect } from "react";
import "./DisbursementTable.scss";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import { getDisbursement } from "services/healthCredits";
import { DisbursementColumns, DisbursementMobileColumns } from "./Columns";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import { IonLabel } from "@ionic/react";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import ConfirmDisbursementDialog from "../ConfirmDisbursementDialog/ConfirmDisbursementDialog";
import DisbursementSuccessDialog from "../DisbursementSuccessDialog/DisbursementSuccessDialog";

const DisbursementTable = () => {
  const { showDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const { dataTable, handleSetTableData, page } = useMNTableUtil();

  const { data: dummyData } = useQuery({
    queryKey: ["GET_HEALTH_CREDITS_DISBURSEMENT"],
    queryFn: async () => {
      const fetchData = await getDisbursement();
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

  console.log("dataTable, page --- ", dataTable, page, dummyData);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={DisbursementColumns} data={dataTable} />
    ) : (
      <MNMobileDataTable columns={DisbursementMobileColumns} data={dataTable} />
    );
  };

  const onConfirm = () => {
    console.info("Confirm dialog");
    // set delay due after confirmation from last modal
    setTimeout(() => {
      showDialog({
        dialogComponent: <DisbursementSuccessDialog />,
        hideCloseBtn: true,
      });
    }, 500);
  };

  return (
    <div
      className={`disbursement-table mn-card secondary mn-bd-color ${breakpoint}`}
    >
      <div className="disbursement-title-desc">
        <IonLabel className="disbursement-title">
          Disbursement Breakdown
        </IonLabel>
        <IonLabel className="disbursement-desc">
          View the breakdown of Health Credits disbursement below.
        </IonLabel>
      </div>

      <RenderTableView />
      <div className="disbursement-footer">
        <div className="disbursement-amount-container">
          <div className="disbursement-footer-text">
            Disbursal Amount for <strong>Jul 2024</strong>
          </div>
          <div className="disbursement-footer-disbursal-total">
            Total Disbursal: <span>₱10,000.00</span>
          </div>
        </div>
        <div>
          <MNButton
            onClick={() => {
              showDialog({
                dialogComponent: (
                  <ConfirmDisbursementDialog setConfirm={onConfirm} />
                ),
                hideCloseBtn: true,
              });
            }}
          >
            Confirm Disbursement
          </MNButton>
        </div>
      </div>
    </div>
  );
};

export default DisbursementTable;

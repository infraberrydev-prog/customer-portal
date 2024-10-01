import { useEffect } from "react";
import "./JobTable.scss";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useQuery } from "@tanstack/react-query";
import { getJob } from "services/healthCredits";
import { JobColumns, JobMobileColumns } from "./Columns";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import MNMobileDataTable from "components/Table/MNMobileDataTable/MNMobileDataTable";
import { useBreakpoint } from "utils/global";

const JobTable = () => {
  const breakpoint = useBreakpoint();
  const {
    dataTable,
    handleSetTableData,
    page,
  } = useMNTableUtil();

  const { data: dummyData } = useQuery({
    queryKey: ["GET_JOB"],
    queryFn: async () => {
      const fetchData = await getJob();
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

  console.log("dataTable, page >> --- ", dataTable, page, dummyData);

  const RenderTableView = () => {
    return breakpoint === "laptop" ? (
      <MNDataTable columns={JobColumns} data={dataTable} />
    ) : (
      <MNMobileDataTable columns={JobMobileColumns} data={dataTable} />
    );
  };
  return (
    <div
      className={`job-table mn-bd-color ${breakpoint}`}
    >
      <RenderTableView />
    </div>
  );
};

export default JobTable;

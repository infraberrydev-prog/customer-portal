import { HistoryData } from "types/Shop/history";

export type QUERY_KEY_TYPE = "getHistoryList";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getHistoryList: "getHistoryList",
};

export const getHistoryList = async ({
  searchValue,
}: {
  searchValue?: string;
}) => {
  console.log("searchValue", searchValue); // TODO: remove during API integration
  // TODO: API integration
  return [
    // Referral
    {
      refNo: "#1239128631786",
      brand: "MetroDental",
      recipientName: "Carlo Jung",
      recipientEmail: "carojung@gmail.com",
      status: "Completed",
      total: "8016.00",
      orderType: 0,
    },
    {
      refNo: "#1239128631559",
      brand: "MetroDental",
      recipientName: "Max Verstappen",
      recipientEmail: "maxvrstpn@gmail.com",
      status: "Pending",
      total: "9999.00",
      orderType: 0,
    },
    {
      refNo: "#1239128632232",
      brand: "MetroDental",
      recipientName: "John Smith",
      recipientEmail: "johnsmith@gmail.com",
      status: "Cancelled",
      total: "19999.00",
      orderType: 0,
    },
    // Gift
    {
      refNo: "#1239128631781",
      brand: "Maxicare",
      recipientName: "Carlo Jung",
      recipientEmail: "carojung@gmail.com",
      status: "Completed",
      total: "8016.00",
      orderType: 1,
    },
    {
      refNo: "#1239128631552",
      brand: "Maxicare",
      recipientName: "Max Verstappen",
      recipientEmail: "maxvrstpn@gmail.com",
      status: "Pending",
      total: "9999.00",
      orderType: 1,
    },
    {
      refNo: "#1239128632233",
      brand: "Maxicare",
      recipientName: "John Smith",
      recipientEmail: "johnsmith@gmail.com",
      status: "Cancelled",
      total: "19999.00",
      orderType: 1,
    },
  ] as HistoryData[];
};

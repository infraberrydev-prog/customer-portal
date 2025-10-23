import { Order } from "types/Shop/order";
import { getHistoryList } from "./history";

export type QUERY_KEY_TYPE = "getOrderData";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getOrderData: "getOrderData",
};

export const getOrderData = async ({ refNo }: { refNo: number }) => {
  // TODO: API integration

  // ! Dummy data ONLY
  const historyList = await getHistoryList({ searchValue: "" });
  const orderData = historyList.find((v) => v.refNo === refNo);
  const products = [
    {
      label: `${orderData?.brand} Family Dental Care Package`,
      amount: "999999",
      image: "/assets/metro-dental-family.png",
      qty: 3,
    },
    {
      label: `${orderData?.brand} Platinum Pass`,
      amount: "999999",
      image: "/assets/metro-dental-family.png",
      qty: 1,
    },
    {
      label: `${orderData?.brand} White Pass`,
      amount: "999999",
      image: "/assets/metro-dental-family.png",
      qty: 1,
    },
  ];
  return {
    refNo: orderData?.refNo,
    status: orderData?.status,
    type: orderData?.orderType,
    timer: "00:15:10",
    dateCompleted: "01-Oct-2025",
    dateCancelled: "01-Oct-2025",
    brand: orderData?.brand,
    products: products.slice(
      0,
      Math.floor(Math.random() * products.length) + 1
    ),
    total: "9999999",
    recipientName: orderData?.recipientName,
    recipientEmail: orderData?.recipientEmail,
    messageToRecipient:
      orderData?.orderType === 1 ? "Merry Christmas!" : undefined,
    billingInfoName: orderData?.recipientName,
    billingInfoAddress: "North Signal Village, Sineguelas Street, Makati City",
  } as Order;
};

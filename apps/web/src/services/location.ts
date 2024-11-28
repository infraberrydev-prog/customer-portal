import { iResponseProvinces } from "../types/User/location";
import { doPost, getRequestHeaders } from "../api/api";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const getProvincesWithCities = async ({
  searchValue,
}: {
  searchValue?: string;
}) => {
  const data = {
    searchValue: searchValue,
    pageNumber: 1,
    displayPerPage: 100,
    sortBy: "provinceCode",
    orderBy: "asc",
  };
  const url = `${USER_API_URL}/location/get-provinces`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iResponseProvinces;
};

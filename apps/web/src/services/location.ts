import api from "../api/api";
import { iResponseProvinces } from "../types/User/location";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const getProvincesWithCities = async ({
  searchValue,
}: {
  searchValue?: string;
}) => {
  const params = {
    searchValue: searchValue, //or Zamboanga Del Sur
    pageNumber: 1,
    displayPerPage: 100,
    sortBy: "provinceCode",
    orderBy: "asc",
  };
  const response = await api.post(
    `${USER_API_URL}/location/get-provinces`,
    params
  );

  console.log("response -- provinces -- ", response.data);

  return response.data as iResponseProvinces;
};

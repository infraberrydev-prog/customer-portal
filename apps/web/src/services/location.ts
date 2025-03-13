import {
  iResponseCityMunicipals,
  iResponseCountries,
  iResponseProvinces,
} from "../types/User/location";
import { doPost, getRequestHeaders } from "../api/api";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

// todo: optimize country consumption
export const getCountries = async ({
  searchValue,
}: {
  searchValue?: string;
}) => {
  const data = {
    searchValue: searchValue, // code, name
    pageNumber: 1,
    displayPerPage: 300,
    sortBy: "name",
    orderBy: "asc",
  };
  const url = `${USER_API_URL}/location/get-countries`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iResponseCountries;
};

export const getProvinces = async ({
  searchValue,
}: {
  searchValue?: string;
}) => {
  const data = {
    searchValue: searchValue, // code, name
    pageNumber: 1,
    displayPerPage: 100,
    sortBy: "name",
    orderBy: "asc",
  };
  const url = `${USER_API_URL}/location/get-psgc-provinces`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iResponseProvinces;
};

export const getCityMunicipals = async ({
  searchValue, // province code / name
}: {
  searchValue?: string;
}) => {
  const data = {
    searchValue: searchValue, // province code / name
    pageNumber: 1,
    displayPerPage: 100,
    sortBy: "name",
    orderBy: "asc",
  };
  const url = `${USER_API_URL}/location/get-psgc-city-municipalities`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iResponseCityMunicipals;
};

export const getBarangays = async ({
  searchValue, // cityMunicipal code / name
}: {
  searchValue?: string;
}) => {
  const data = {
    searchValue: searchValue, // cityMunicipal code / name
    pageNumber: 1,
    displayPerPage: 100,
    sortBy: "name",
    orderBy: "asc",
  };
  const url = `${USER_API_URL}/location/get-psgc-barangays`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iResponseCityMunicipals;
};

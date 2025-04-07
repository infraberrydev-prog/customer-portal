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

// •⁠  ⁠Search Value -> code or name of city/municpality
// •⁠  provinceCode(optional): province code
export const getCityMunicipals = async ({
  provinceCode,
}: {
  provinceCode?: string;
}) => {
  const data = {
    searchValue: "",
    provinceCode: provinceCode, // province code / name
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

// •⁠  ⁠Search Value -> code or name of brgy
// •⁠  cityMunicipalityCode code(optional): city_municpality code
export const getBarangays = async ({
  cityMunicipalCode, // cityMunicipal code / name
}: {
  cityMunicipalCode?: string;
}) => {
  const data = {
    cityMunicipalityCode: cityMunicipalCode, // cityMunicipal code / name
    pageNumber: 1,
    displayPerPage: 900,
    sortBy: "name",
    orderBy: "asc",
  };
  const url = `${USER_API_URL}/location/get-psgc-barangays`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iResponseCityMunicipals;
};

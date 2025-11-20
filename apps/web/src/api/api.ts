import axios, { AxiosRequestHeaders } from "axios";
import { iServicePayload } from "../types/Global/global";
import { AuthToken } from "../types/User/users";
import { CUSTOMER_API_URL, CUSTOMER_API_X_API_KEY } from "./constants";

type MNRequestBody<T = Record<string, unknown>> = T;

interface ZustandLocal<
  TState extends Record<string, unknown> = Record<string, unknown>
> {
  state: TState;
  version: number;
}

// const HTTP_STATUS = {
//   ok: 200,
//   created: 201,
//   noContent: 204, // Often used for successful PUT or DELETE operations
//   badRequest: 400, // Bad request error
//   unauthorized: 401, // Authentication has not yet been provided or is failed
//   forbidden: 403, // No Permission
//   notFound: 404, // Resource not found
//   internalServerError: 500, // Generic error message, a server-side error
// };
export const APP_PRODUCT_CODE = import.meta.env.VITE_APP_PRODUCT_CODE;

export const getRequestHeaders = async (
  authenticated = false,
  storageKey = "authUser",
  tokenKey = "authToken",
  origin = ""
) => {
  let headers: Partial<AxiosRequestHeaders> = {
    "Content-Type": "application/json",
    "X-API-KEY": getXApiKey(origin) || undefined,
  };

  if (authenticated) {
    const localData = JSON.parse(
      localStorage.getItem(storageKey) as string
    ) as ZustandLocal; // Assuming you're storing the token in localStorage/zustand, pass the key used
    const token = (localData.state[tokenKey] as AuthToken)?.token;
    if (token) {
      headers = {
        ...headers,
        Authorization: `Bearer ${token}`, // Add the Bearer token
      };
    } else {
      console.warn("No token found for authenticated request");
    }
  }

  return headers as AxiosRequestHeaders;
};

export const doGet = ({
  url,
  headers,
  params,
}: {
  url: string;
  headers: AxiosRequestHeaders;
  params?: iServicePayload | Record<string, unknown>;
}) => {
  return axios.get(url, {
    headers: headers,
    params,
  });
};

export const doPost = ({
  url,
  headers,
  data,
}: {
  url: string;
  headers: AxiosRequestHeaders;
  data: MNRequestBody | FormData;
}) => {
  return axios.post(url, data, {
    headers: headers,
  });
};

export const doPatch = ({
  url,
  headers,
  data,
}: {
  url: string;
  headers: AxiosRequestHeaders;
  data: MNRequestBody;
}) => {
  return axios.patch(url, data, {
    headers: headers,
  });
};

export const doPut = <T>({
  url,
  headers,
  data,
}: {
  url: string;
  headers: AxiosRequestHeaders;
  data: MNRequestBody<T>;
}) => axios.put(url, data, { headers });

export const doDelete = <T>({
  url,
  headers,
  data,
}: {
  url: string;
  headers: AxiosRequestHeaders;
  data: MNRequestBody<T>;
}) => {
  return axios.delete(url, { data, headers });
};

const getXApiKey = (origin: string) => {
  switch (origin) {
    case CUSTOMER_API_URL:
      return CUSTOMER_API_X_API_KEY;
    default:
      return "";
  }
};

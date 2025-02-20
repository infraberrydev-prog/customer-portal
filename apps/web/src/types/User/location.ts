import { ResponseMetaData } from "../Global/global";

export interface Province {
  code: string;
  name: string;
  region_code: string;
  island_group_code: string;
  psgc_10_digit_code: string;
}

export interface CityMunicipal {
  cityMunicipalCode: string;
  cityMunicipalName: string;
}

export interface iResponseProvinces {
  data: Province[];
  meta: ResponseMetaData;
}

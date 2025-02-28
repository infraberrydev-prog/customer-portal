import { ResponseMetaData } from "../Global/global";

export interface Province {
  code: string;
  name: string;
  region_code: string;
  island_group_code: string;
  psgc_10_digit_code: string;
}

export interface CityMunicipal {
  code: string;
  name: string;
  old_name: string;
  is_capital: boolean;
  is_city: boolean;
  is_municipality: boolean;
  province_code: string;
  district_code: string;
  region_code: string;
  island_group_code: string;
  psgc_10_digit_code: string;
}

export interface iResponseProvinces {
  data: Province[];
  meta: ResponseMetaData;
}

export interface iResponseCityMunicipals {
  data: CityMunicipal[];
  meta: ResponseMetaData;
}

export interface iViewLocation {
  code: string;
  description: string;
}

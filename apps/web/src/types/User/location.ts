import { ResponseMetaData } from "../Global/global";

export interface Province {
  provinceCode: string;
  provinceName: string;
  cityMunicipal: CityMunicipal[];
}

export interface CityMunicipal {
  cityMunicipalCode: string;
  cityMunicipalName: string;
}

export interface iResponseProvinces {
  data: Province[];
  meta: ResponseMetaData;
}

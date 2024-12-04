import { ResponseMetaData } from "./global";

export interface Provider {
  provider_code: string;
  provider_name: string;
}

export interface iResponseProviders {
  data: Provider[];
  meta: ResponseMetaData;
}

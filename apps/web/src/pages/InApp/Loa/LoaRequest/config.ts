import { iGenericLookUpObj } from "types/Global/global";

const LOA_REQUEST_TYPES: Record<string, iGenericLookUpObj<string>> = {
  procedure: {
    code: "procedure",
    description: "Procedure",
  },
  consultation: {
    code: "op_consult",
    description: "Consultation",
  },
};

export default LOA_REQUEST_TYPES;

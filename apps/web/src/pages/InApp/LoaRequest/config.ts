import { iGenericLookUpObj } from "types/Global/global";

const LOA_REQUEST_TYPES: Record<string, iGenericLookUpObj<string>> = {
  opLab: {
    code: "op_lab",
    description: "OP Laboratory",
  },
  consultation: {
    code: "op_consult",
    description: "Consultation",
  },
};

export default LOA_REQUEST_TYPES;

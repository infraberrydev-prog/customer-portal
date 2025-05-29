import LoaHome from "./LoaHome/LoaHome";
import ConfirmDetails from "./ConfirmDetails/ConfirmDetails";
import LoaRequestType from "./LoaRequestType/LoaRequestType";

export const RENDER_PAGE = {
  stepZero: 0,
  stepOne: 1,
  stepTwo: 2,
  stepThree: 3,
  stepFour: 4,
};

export const STEP_COMPONENTS = {
  [RENDER_PAGE.stepZero]: LoaHome,
  [RENDER_PAGE.stepOne]: ConfirmDetails,
  [RENDER_PAGE.stepTwo]: LoaRequestType,
  [RENDER_PAGE.stepThree]: LoaRequestType,
  [RENDER_PAGE.stepFour]: LoaRequestType,
};

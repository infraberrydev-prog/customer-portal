import LoaHome from "./LoaHome/LoaHome";
import ConfirmDetails from "./ConfirmDetails/ConfirmDetails";
import LoaRequestType from "./LoaRequestType/LoaRequestType";
import LoaUpload from "./LoaUpload/LoaUpload";
import ConsultationRequest from "./ConsultationRequest/ConsultationRequest";
import RequestSummaryParent from "./RequestSummary/RequestSummaryParent";
import RequestSent from "./RequestSummary/RequestSent/RequestSent";

export const RENDER_PAGE = {
  stepZero: 0,
  stepOne: 1,
  stepTwo: 2,
  stepThree: 3,
  stepFour: 4,
  stepFive: 5,
  stepSix: 6,
};

export const STEP_COMPONENTS = {
  //[RENDER_PAGE.stepZero]: LoaUpload,
  [RENDER_PAGE.stepZero]: LoaHome,
  [RENDER_PAGE.stepOne]: ConfirmDetails,
  [RENDER_PAGE.stepTwo]: LoaRequestType,
  [RENDER_PAGE.stepThree]: ConsultationRequest,
  [RENDER_PAGE.stepFour]: RequestSummaryParent,
  [RENDER_PAGE.stepFive]: RequestSent,
};

export const STEP_COMPONENTS_TEST = {
  //[RENDER_PAGE.stepZero]: LoaUpload,
  [RENDER_PAGE.stepZero]: LoaHome,
  [RENDER_PAGE.stepOne]: ConfirmDetails,
  [RENDER_PAGE.stepTwo]: LoaRequestType,
  [RENDER_PAGE.stepThree]: LoaUpload,
  [RENDER_PAGE.stepFour]: ConsultationRequest,
  [RENDER_PAGE.stepFive]: RequestSummaryParent,
  [RENDER_PAGE.stepSix]: RequestSent,
};

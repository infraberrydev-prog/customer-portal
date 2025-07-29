import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import "./ResetPassword.scss";
import "swiper/css";
import { FC, useEffect, useRef } from "react";

import { useBreakpoint } from "utils/global";
// import VerifyCode from "./VerifyCode/VerifyCode";
import VerifyFailed from "./VerifyFailed/VerifyFailed";
import MNOtpScreen from "components/MNOtpScreen/MNOtpScreen";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useResetPwdStore } from "./useResetPwdStore";
import { useMNDialogStore } from "components/MNDialog/store";
import ConfirmDialog from "./ConfirmDialog/ConfirmDialog";
import MNResetPasswordForm, {
  ResetPasswordFormTypes,
} from "../../../components/MNResetPasswordForm/MNResetPasswordForm";
import { shallow } from "zustand/shallow";
import { SiteLogo } from "../../../assets";
import { ScreenNames } from "utils/lib/constants";

interface iResetPassword {
  type: ResetPasswordFormTypes;
}

const ResetPassword: FC<iResetPassword> = ({ type }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const [renderPage, emailAddress, changeToken, isValidRequest] =
    useResetPwdStore(
      (store) => [
        store.renderPage,
        store.emailAddress,
        store.changeToken,
        store.isValidRequest,
      ],
      shallow
    );
  const swiper = useRef<SwiperRef>(null);
  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  return (
    <MNPageNavAnimation>
      <div className={`reset-pwd-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="reset-pwd-form-container">
          <Swiper
            className="swiperLogin"
            ref={swiper}
            autoHeight={true}
            height={100}
            noSwiping={true}
            allowTouchMove={false}
            slidesPerView={1}
            initialSlide={renderPage}
          >
            <SwiperSlide>{/* <VerifyCode /> */}</SwiperSlide>

            <SwiperSlide>{!isValidRequest && <VerifyFailed />}</SwiperSlide>

            <SwiperSlide>
              {isValidRequest && (
                <div className="reset-card-container">
                  {type === "reset" && (
                    <SiteLogo className={`mn-public-form-logo ${breakpoint}`} />
                  )}
                  <MNResetPasswordForm
                    type={type}
                    changeToken={changeToken ?? ""}
                    emailAddress={emailAddress}
                  />
                </div>
              )}
            </SwiperSlide>

            <SwiperSlide>
              <MNOtpScreen
                emailAddress={emailAddress}
                handleSubmitOTP={() => {
                  showDialog({
                    dialogComponent: <ConfirmDialog />,
                    hideCloseBtn: true,
                  });
                }}
                // TODO: Revisit this once it's in use, as the instruction text has not yet been defined for this.
                triggerBy={ScreenNames.RESET_PASSWORD}
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ResetPassword;

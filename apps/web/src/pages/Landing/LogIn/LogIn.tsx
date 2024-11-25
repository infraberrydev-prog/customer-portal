import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./LogIn.scss";
import { useEffect, useRef } from "react";

import { useBreakpoint } from "utils/global";
import { SiteLogo } from "assets";
// import { useMNDialogStore } from "components/MNDialog/store";
// import ConsentDialog from "./ConsentDialog/ConsentDialog";
import { useLoginStore } from "./useLoginStore";
import LoginForm from "./LoginForm/LoginForm";
import MNOtpScreen from "components/MNOtpScreen/MNOtpScreen";
import { RENDER_PAGE } from "./config";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useAuthStore } from "stores/global/auth";
import { includes } from "lodash";

const LogIn = () => {
  // const { showDialog } = useMNDialogStore();
  // const { goTo } = useNavigateAnimation();
  const { renderPage, setRenderPage, emailAddress } = useLoginStore();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  // const isFirstTimeLogin = true; // todo api integration here
  const { setAuthUser } = useAuthStore();
  const { goTo } = useNavigateAnimation();

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  useEffect(() => {
    return () => {
      setRenderPage(RENDER_PAGE.login);
    };
  }, []);

  return (
    <MNPageNavAnimation>
      <div className={`login-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="login-form-container">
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
            <SiteLogo className="login-form-logo" />
            <SwiperSlide>
              <LoginForm />
            </SwiperSlide>
            <SwiperSlide>
              <MNOtpScreen
                emailAddress={emailAddress}
                handleSubmitOTP={() => {
                  // TODO: API integration - hardcoded to simulate member non member
                  const isMember = includes(emailAddress, "member");
                  const memberType = includes(emailAddress, "dependent"); // hardcore to set member type
                  setAuthUser({
                    fullName: isMember ? "kppMember" : "nonMember",
                    memberType: memberType ? "dependent" : "principal",
                  } as { [x: string]: string }); // todo: update API auth and typings
                  goTo(ROUTES_URL.konsultaProfile.index); // make kunsulta profile as default
                  // if (isFirstTimeLogin) {
                  //   showDialog({ dialogComponent: <ConsentDialog /> });
                  // }
                }}
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LogIn;

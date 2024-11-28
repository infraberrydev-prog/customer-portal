import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./LogIn.scss";
import { useEffect, useRef } from "react";

import { getApiErrorMsg, useBreakpoint } from "utils/global";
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
// import { includes } from "lodash";
import { validateOTPLogin } from "../../../services/auth";
import { showToast } from "../../../components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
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

  const handleSubmit = async (otpCode: string) => {
    // TODO: API integration - hardcoded to simulate member non member
    const isMember = includes(emailAddress, "member");
    const memberType = includes(emailAddress, "dependent"); // hardcore to set member type

    // TODO: REMOVE THIS CONDITION - this is for demo purpose only - ELSE condition is the thru code-integration
    if (isMember || memberType) {
      const dummyUserData = {
        access: {
          token:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlb2Rvcm9fbWFuYWJhdEBtZWRpbGluay5waCIsInN1YiI6NTgsImp0aSI6IjZmNHZKdkFGUVciLCJpYXQiOjE3MzIxNzUwODcsImV4cCI6MTczMjE3ODY4N30.HbLdZqd-t9d_do-Xi7kxTSO3ZHyvrzbJhDUUHixd7JQ",
          tokenExpiry: "2024-11-21 16:44:47",
        },
        user: {
          code: "qIxRznKz8l",
          email: "teodoro_manabat@medilink.ph",
          firstName: isMember ? "kppMember" : "nonMember",
          middleName: "Castillon",
          lastName: "Manabat",
          suffix: "",
          gender: "M",
          phoneNumber: "09123456789",
          birthDate: "1999-10-10T00:00:00.000Z",
          address: "#100 Somewhere Street",
          cityMunicipalCode: "CMC872",
          cityMunicipalName: "Manila City",
          provinceCode: "PC47",
          provinceName: "Metro Manila",
          postalCode: "1781",
          is_kpp_member: false,
          role: [
            {
              roleId: 2,
              roleName: memberType ? "dependent" : "principal",
            },
          ],
          first_time_login: true,
        },
      };
      setAuthUser({
        userDetails: dummyUserData.user,
        token: dummyUserData.access,
      });
      goTo(ROUTES_URL.konsultaProfile.index); // make kunsulta profile as default
      // TODO: line 52 - 91 should be remove once API for KPP is okay
    } else {
      try {
        const response = await validateOTPLogin({
          email: emailAddress,
          otp: otpCode,
        });
        console.log("response ---- ", response);
        if (response && response.access && response.user) {
          setAuthUser({
            userDetails: response.user,
            token: response.access,
          });
          goTo(ROUTES_URL.konsultaProfile.index); // make kunsulta profile as default
        }
      } catch (error) {
        console.log("error -- ", error);
        const errorResp = getApiErrorMsg(error as unknown as AxiosError);
        showToast("error", {
          message: errorResp,
        });
      }
    }
  };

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
                handleSubmitOTP={handleSubmit}
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LogIn;

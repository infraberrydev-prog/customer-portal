import "./MemberCertificate.scss";
import { useBreakpoint } from "utils/global";
import { SiteLogo, VerifiedGreenIcon } from "assets";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";

const MemberCertificate = () => {
  const breakpoint = useBreakpoint();

  return (
    <>
      {/* <Header
        pageRef={contentRef as MutableRefObject<HTMLIonContentElement>}
        hideItems={isSetNewPassword}
      /> */}
      <MNPageNavAnimation>
        <div className={`member-certificate-cntr ${breakpoint}`}>
          <div className="mn-bg-pattern" />
          <div className="member-cert-content">
            <div className="member-cert-content-cntr">
              <SiteLogo className="member-cert-logo" />
              <div className="member-cert-contents">
                <div className="member-cert-card">
                  <div className="mc-row">
                    <KeyValuePair
                      keyText="Full Name"
                      value="Juan Santos Dela Cruz"
                    />
                  </div>
                  <div className="mc-row">
                    <KeyValuePair keyText="Gender" value="Male" />
                    <KeyValuePair keyText="Date of Birth" value="16-JUN-1985" />
                  </div>
                </div>
              </div>

              <div className="member-cert-contents">
                <div className="member-cert-table">
                  <div className="member-details-verify-row head">
                    <div className="member-card-label">Account Details</div>
                    <div></div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">
                      Updated Email Address
                    </div>
                    <div>
                      <VerifiedGreenIcon />
                    </div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">
                      Updated Mobile Number
                    </div>
                    <div>
                      <VerifiedGreenIcon />
                    </div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">Facial Recognition</div>
                    <div>
                      <VerifiedGreenIcon />
                    </div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">E-signature</div>
                    <div>
                      <VerifiedGreenIcon />
                    </div>
                  </div>
                </div>
              </div>
              <div className="member-cert-footer">
                <div className="mc-footer-contact">
                  Need help? Please contact: mediflex_contactus@medilink.ph
                </div>
                <SiteLogo className="member-cert-logo small-size" />
              </div>
            </div>
          </div>
        </div>
      </MNPageNavAnimation>
    </>
  );
};

export default MemberCertificate;

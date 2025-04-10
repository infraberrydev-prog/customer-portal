import "./MNFooter.scss";
import { useBreakpoint } from "../../../utils/global";
import { IonLabel } from "@ionic/react";
const MAIN_WEB_URL = import.meta.env.VITE_MAIN_WEB_URL;
const FOOTER_LINKS = [
  {
    url: `${MAIN_WEB_URL}terms-and-conditions`,
    text: "Terms and Conditions",
  },
  {
    url: `${MAIN_WEB_URL}privacy-policy`,
    text: "Privacy Policy",
  },
];

const MNFooter = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`mn-private-footer ${breakpoint}`}>
      <span className="mn-footer-link-container">
        <span>Need help? Please contact:</span>
        <IonLabel className="mn-footer-link">
          mediflex_contactus@medilink.ph
        </IonLabel>
      </span>
      <div className="footer-container">
        <div className="mn-private-footer-links">
          {FOOTER_LINKS.map((link, index) => {
            return (
              <a
                className="mn-footer-link"
                target="_blank"
                key={index}
                href={link.url}
              >
                {link.text}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MNFooter;

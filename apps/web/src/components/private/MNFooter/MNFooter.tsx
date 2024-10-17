import "./MNFooter.scss";
import { useBreakpoint } from "../../../utils/global";
import { IonLabel } from "@ionic/react";

const FOOTER_LINKS = [
  {
    url: "",
    text: "Terms and Condition",
  },
  {
    url: "",
    text: "Privacy Policy",
  },
];

const MNFooter = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`mn-private-footer ${breakpoint}`}>
      <IonLabel className="mn-footer-link">
        mediflex_contactus@medilink.ph
      </IonLabel>
      <div className="footer-container">
        <div className="mn-private-footer-links">
          {FOOTER_LINKS.map((link, index) => {
            return (
              <a className="mn-footer-link" key={index}>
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

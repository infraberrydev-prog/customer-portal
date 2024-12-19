import { useLocation } from "react-router-dom";

import "./Footer.scss";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import {
  FbIcon,
  IgIcon,
  LinkedInIcon,
  TiktokIcon,
  XIcon,
  FooterLogo,
} from "src/assets";
import { EMAIL_CONTACT, useBreakpoint } from "utils/global";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { IonSpinner } from "@ionic/react";
import { useFormsStore } from "../../../stores/global/forms";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../forms/MNFormInput/MNFormInput";
import { subscribe } from "../../../services/newsletter";
import ROUTES_URL from "../../../routes/constants/routes";

interface iNewsletterForm {
  emailAddress: string;
}

const Footer = () => {
  const breakpoint = useBreakpoint();
  const location = useLocation();
  const [successMsg, setSuccessMsg] = useState("");
  const { formLoading, setFormLoading } = useFormsStore();

  const useFormMethods = useForm<iNewsletterForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, clearErrors, setError, resetField } = useFormMethods;

  const emailField: MNFormInputProps = {
    label: "",
    isNewLetter: true,
    name: "emailAddress",
    type: "email",
    placeholder: "Enter your email address",
    maxlength: 80,
    rules: {
      required: "Please enter your email.",
      pattern: {
        value: /^(?!.*\.\.)[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
        message: "Invalid email address",
      },
    },
  };

  const generateRandomToken = () => {
    return Math.random().toString(36).substring(2);
  };

  const onSubmit: SubmitHandler<iNewsletterForm> = async (data) => {
    const unsubscribeToken = generateRandomToken() + generateRandomToken();
    console.log("data -- ", data, unsubscribeToken);

    setFormLoading(true);

    try {
      const response = await subscribe({
        emailAddress: data.emailAddress,
        unsubscribeToken,
      });
      console.log("Email sent successfully:", response.data);
      setFormLoading(false);
      setSuccessMsg("Successfully subscribed");
      setTimeout(() => {
        resetField("emailAddress");
        setSuccessMsg("");
        clearErrors();
      }, 3000);
    } catch (error) {
      console.error("Error sending email:", error);
      const errorResponse = error as AxiosError;
      setError("emailAddress", {
        message:
          errorResponse.response &&
          (errorResponse.response!.data as { error: { message: string } }).error
            .message,
      });
      setFormLoading(false);
    }
  };

  useEffect(() => {
    setSuccessMsg("");
    clearErrors();
  }, [location]);

  return (
    <div className={`landing-footer ${breakpoint} secondary mn-bg-color`}>
      <div className="copy-rights">
        <div className="footer-site-logo">
          <FooterLogo />
        </div>
        <div className="copy-right-text">
          MediFlex @ 2024. All rights reserved.
        </div>
        <div className="social-links">
          <a
            href="https://www.facebook.com/mediflexphilippines/"
            className="social-btn"
            title="Facebook"
            target="_blank"
          >
            <FbIcon />
          </a>
          <a
            href="https://www.instagram.com/mediflexph/"
            className="social-btn"
            title="Instagram"
            target="_blank"
          >
            <IgIcon />
          </a>
          <a
            href="https://x.com/mediflexph"
            className="social-btn"
            title="Twitter"
            target="_blank"
          >
            <XIcon />
          </a>
          <a
            href="https://www.tiktok.com/@mediflexph?_t=8oHePh3H6MU&_r=1"
            className="social-btn"
            title="TikTok"
            target="_blank"
          >
            <TiktokIcon />
          </a>
          <a
            href="https://www.linkedin.com/company/mediflexph/"
            className="social-btn"
            title="Instagram"
            target="_blank"
          >
            <LinkedInIcon />
          </a>
        </div>
        <a href={`mailto:${EMAIL_CONTACT}`} className="support-email">
          {EMAIL_CONTACT}
        </a>
      </div>

      <div className="footer-links subLinks1">
        <div className="footer-link-title">Links</div>
        <div className="links-container">
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.index;
            }}
          >
            Home
          </span>
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.ourStory;
            }}
          >
            Our Story
          </span>
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.contactUs;
            }}
          >
            Contact Us
          </span>
        </div>
      </div>
      <div className="footer-links subLinks">
        <div className="footer-link-title">Resources</div>
        <div className="links-container">
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.healthContent;
            }}
          >
            Health Content
          </span>
          <span
            className="footer-link disabled"
            // todo: enable once content ready
            // onClick={() => {
            //   window.location.href = ROUTES_URL.landing.termsAndConditions;
            // }}
          >
            Terms and Conditions
          </span>
          <span
            className="footer-link disabled"
            // todo: enable once content ready
            // onClick={() => {
            //   window.location.href = ROUTES_URL.landing.privacyPolicy;
            // }}
          >
            Privacy Policy
          </span>
        </div>
      </div>
      <div className="footer-links subLinks">
        <div className="footer-link-title"> Be Our Partner</div>
        <div className="links-container">
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.merchant;
            }}
          >
            Be a Merchant
          </span>
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.customer;
            }}
          >
            Be a Customer
          </span>
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.beneficiaries;
            }}
          >
            Beneficiaries
          </span>
        </div>
      </div>
      <div className="news-letter">
        <div className="footer-link-title">Join our Newsletter</div>
        <div className="email-btn">
          <FormProvider {...useFormMethods}>
            <div>
              <MNFormInput {...emailField} successMsg={successMsg} />
            </div>
          </FormProvider>
          <button
            className="subscribe-btn"
            disabled={formLoading}
            onClick={handleSubmit(onSubmit)}
          >
            Subscribe
          </button>
          {formLoading && (
            <IonSpinner className="newsletter-loading" color="primary" />
          )}
        </div>
      </div>
    </div>
  );
};
export default Footer;

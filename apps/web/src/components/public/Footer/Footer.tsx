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

import { useBreakpoint } from "utils/global";
import { AxiosError } from "axios";
import { render } from "@react-email/components";
import Newsletter from "../EmailTemplates/Newsletter";
import { useEffect, useState } from "react";
import { subscribe } from "services/newsletter";
import { useFormsStore } from "stores/global/forms";
import { IonSpinner } from "@ionic/react";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../forms/MNFormInput/MNFormInput";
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
  const { handleSubmit, clearErrors, setError } = useFormMethods;

  const emailField: MNFormInputProps = {
    isNewLetter: true,
    label: "",
    name: "emailAddress",
    type: "email",
    placeholder: "Enter your email address",
    rules: {
      required: "Please enter your email.",
      pattern: {
        value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
        message: "Incorrect email address format.",
      },
    },
  };

  const generateRandomToken = () => {
    return Math.random().toString(36).substring(2);
  };

  const onSubmit: SubmitHandler<iNewsletterForm> = async (data) => {
    const unsubscribeToken = generateRandomToken() + generateRandomToken();
    console.log("data -- ", data, unsubscribeToken);
    const renderNewsletter = render(
      <Newsletter unsubscribeToken={unsubscribeToken} />
    );
    setFormLoading(true);
    try {
      const response = await subscribe({
        emailAddress: data.emailAddress,
        unsubscribeToken,
        renderNewsletter,
      });
      console.log("Email sent successfully:", response.data);
      setFormLoading(false);
      setSuccessMsg("Successfully subscribed to newsletter");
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
          <button className="social-btn">
            <FbIcon />
          </button>
          <button className="social-btn">
            <IgIcon />
          </button>
          <button className="social-btn">
            <XIcon />
          </button>
          <button className="social-btn">
            <TiktokIcon />
          </button>
          <button className="social-btn">
            <LinkedInIcon />
          </button>
        </div>
        <a
          href="mailto:mediflex_contactus@medilink.ph"
          className="support-email"
        >
          mediflex_contactus@medilink.ph
        </a>
      </div>

      <div className="footer-links subLinks">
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
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.termsAndConditions;
            }}
          >
            Terms and Conditions
          </span>
          <span
            className="footer-link"
            onClick={() => {
              window.location.href = ROUTES_URL.landing.privacyPolicy;
            }}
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
            <MNFormInput {...emailField} successMsg={successMsg} />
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

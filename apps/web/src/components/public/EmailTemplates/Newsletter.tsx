import {
  Html,
  Container,
  Img,
  Heading,
  Text,
  Row,
  Section,
  Column,
} from "@react-email/components";

import { CSSProperties } from "react";

const emailContainer = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#F5F6FB",
  width: "100%",
} as Partial<CSSProperties>;

const bodyCta = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "16px",
  height: "100%",
  width: "100%",
  backgroundColor: "white",
} as Partial<CSSProperties>;

const footerCta = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "32px",
  height: "100%",
  width: "100%",
  backgroundColor: "#DCDEE2",
} as Partial<CSSProperties>;

const supportEmail = {
  color: "#52A1FF",
  fontWeight: "600",
  textDecoration: "none",
} as Partial<CSSProperties>;

const banner = { objectFit: "contain" } as Partial<CSSProperties>;

const footerText = {
  textAlign: "center",
} as Partial<CSSProperties>;

const footerLogoCta = {
  margin: "16px 0px 32px 0px",
} as Partial<CSSProperties>;

const footerLinks = {
  color: "#666668",
  fontSize: "14px",
  textDecoration: "none",
} as Partial<CSSProperties>;

const footerLinksColumn = {
  textAlign: "center",
  width: "200px",
} as Partial<CSSProperties>;

// !note: replcae this from aws storage and hosting is okay, as weell as the LOGO
const bannerSrc =
  "https://firebasestorage.googleapis.com/v0/b/poc-philgood.appspot.com/o/newsletterbanner.png?alt=media&token=81093dc8-8120-4e85-b8a4-8c31cabe7b1a";

const pgFeaturesImg =
  "https://firebasestorage.googleapis.com/v0/b/poc-philgood.appspot.com/o/features.png?alt=media&token=42f74b8a-fa0c-4f05-97ce-99098904cf93";

const socialsLogoImg =
  "https://firebasestorage.googleapis.com/v0/b/poc-philgood.appspot.com/o/Social%20icons.png?alt=media&token=8e781794-69b8-4ca6-be98-84c721df48f0";

 
const APP_URL = import.meta.env.VITE_APP_URL;

interface iNewsletter {
  unsubscribeToken: string;
}
const Newsletter = ({ unsubscribeToken }: iNewsletter) => {
  return (
    <Html lang="en" dir="ltr">
      <Container style={emailContainer}>
        <Img src={bannerSrc} style={banner} />
        <Row style={bodyCta}>
          <Row>
            <Heading as="h2">Welcome to MediFlex newsletter!</Heading>
            <Text>
              Thank you for subscribing to our newsletter. We're thrilled to
              have you on board! Get ready to receive the latest updates on
              health tips, wellness insights, exclusive offers, all designed to
              help you feel your best every day.
            </Text>
          </Row>
          <Img src={pgFeaturesImg} />
          <Row>
            <Text>
              {` If you have any questions or need assistance, our dedicated
              support team is here to help. Feel free to reach out to us at `}
              <a style={supportEmail}>{` mediflex_contactus@medilink.com.`}</a>
            </Text>

            <Text>Warm regards,</Text>
            <Text style={{ fontWeight: "700" }}>MediFlex Team</Text>

            <Text>
              If you don't want to receive this type of email, you may
              unsubscribe{" "}
              <a
                href={`${APP_URL}newsletter/unsubscribe/${unsubscribeToken}`}
                target="_blank"
              >
                here
              </a>
              .
            </Text>
          </Row>
        </Row>
        <Section style={footerCta}>
          <Row>
            <Text style={footerText}>
              Any questions or concerns? Please contact
              <a style={supportEmail}>{` mediflex_contactus@medilink.com`}</a>
            </Text>
          </Row>
          <Row style={footerLogoCta}>
            <Img src={socialsLogoImg} />
          </Row>
          <Row style={{ textAlign: "center" }}>
            <Column style={footerLinksColumn}>
              <a style={footerLinks} href={`${APP_URL}`} target="_blank">
                FAQs
              </a>
            </Column>
            <Column style={footerLinksColumn}>
              <a
                style={footerLinks}
                href={`${APP_URL}terms-and-conditions`}
                target="_blank"
              >
                Terms & Conditions
              </a>
            </Column>
            <Column style={footerLinksColumn}>
              <a
                style={footerLinks}
                href={`${APP_URL}privacy-policy`}
                target="_blank"
              >
                Privacy Policy
              </a>
            </Column>
          </Row>
        </Section>
      </Container>
    </Html>
  );
};

export default Newsletter;

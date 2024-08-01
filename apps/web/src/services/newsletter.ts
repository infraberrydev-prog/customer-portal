import axios from "axios";

const API_URL = import.meta.env.VITE_CMS_API_URL;

export const subscribe = async ({
  emailAddress,
  unsubscribeToken,
  renderNewsletter,
}: {
  emailAddress: string;
  unsubscribeToken: string;
  renderNewsletter: string;
}) => {
  const response = await axios.post(
    `${API_URL}/api/newsletter-subscribers`,
    {
      to: emailAddress,
      subject: "Welcome to PhilGood Newsletter!",
      unsubscribeToken,
      html: renderNewsletter,
    }
  );
 
  return response;
};

export const unsubscribe = async ({
  token,
}: {
  token: string;
}) => {
  const response = await axios.get(
    `${API_URL}/api/unsubscribe/${token}`,
  );
 
  return response;
};
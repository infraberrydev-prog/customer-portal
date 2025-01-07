import { marked } from "marked";
import he from "he";

export const stripMarkdown = (markdown: string): string => {
  // Convert markdown to HTML
  const html = marked(markdown);
  // Remove HTML tags
  const plainTextWithEntities = (html as string).replace(/<\/?[^>]+(>|$)/g, "");
  // Decode HTML entities
  const plainText = he.decode(plainTextWithEntities);
  return plainText;
};

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
};

export const emailValidation = (errMsg?: string) => {
  return {
    value: /^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
    message: errMsg || "Invalid email address", // custom error message
  };
};

export const emailValidateChars = (value: string) => {
  const repetitiveSpecialChars = /(\.\.|@@|__|--)/;
  return !repetitiveSpecialChars.test(value) || "Invalid email address";
};

export const toIsoDateTime = (dateTimeString: Date): string => {
  const year = dateTimeString.getFullYear();
  const month = (dateTimeString.getMonth() + 1).toString().padStart(2, "0");
  const dateOfMonth = dateTimeString.getDate().toString().padStart(2, "0");
  const hour = dateTimeString.getHours().toString().padStart(2, "0");
  const minute = dateTimeString.getMinutes().toString().padStart(2, "0");

  return `${year}-${month}-${dateOfMonth}T${hour}:${minute}:00.000`;
};

export const formatCurrency = (value: string, hidden?: boolean): string => {
  const numericValue = value.replace(/[^0-9]/g, ""); // remove non-numeric characters
  const formatted = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(parseInt(numericValue, 10) || 0);

  return hidden ? formatted.replace(/[\d,.]/g, "*") : formatted;
};

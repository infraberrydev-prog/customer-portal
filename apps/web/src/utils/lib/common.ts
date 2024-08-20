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
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${secs}`;
};

export const emailValidation = (errMsg?: string) => {
  return {
    value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    message: errMsg || "Incorrect email address format.", // custom error message
  }
}

export const toIsoDateTime = (dateTimeString: Date): string => {
  const year = dateTimeString.getFullYear();
  const month = (dateTimeString.getMonth() + 1).toString().padStart(2, "0");
  const dateOfMonth = dateTimeString.getDate().toString().padStart(2, "0");
  const hour = dateTimeString.getHours().toString().padStart(2, "0");
  const minute = dateTimeString.getMinutes().toString().padStart(2, "0");

  return `${year}-${month}-${dateOfMonth}T${hour}:${minute}:00.000`;
};
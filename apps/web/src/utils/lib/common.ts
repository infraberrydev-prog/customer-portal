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
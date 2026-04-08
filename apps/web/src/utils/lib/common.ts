import { maskitoNumberOptionsGenerator } from "@maskito/kit";
import he from "he";
import { isEmpty } from "lodash";
import { marked } from "marked";
import {
  iFormSearchDropdownProps,
  iGenericLookUpObj,
} from "../../types/Global/global";
import { DEFAULT_DATE_FORMAT } from "./validations";
import dayjs from "dayjs";
import { PAYORS } from "types/Global/constants";

/**----------FILE UPLOAD AND OTHER FILE/IMG RELATED FUNCTIONS----------*/

export const convertBase64ToUint8Array = (base64: string) => {
  const binaryString = atob(base64.split(",")[1]);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

export const convertBase64ToFile = (base64: string, filename: string) => {
  const contentType = base64.match(/^data:(.*?);base64/)?.[1];
  if (!contentType) return undefined;

  // File bytes
  const uint8Array = convertBase64ToUint8Array(base64);
  // Filename
  const ext = contentType.split("/")[1] || "";
  const baseName = filename.replace(/\.[^/.]+$/, "");
  const finalFilename = ext ? `${baseName}.${ext}` : filename;
  // New file object
  return new File([uint8Array], finalFilename, { type: contentType });
};

export const loadImage = (file: File): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(url); // Clean up after load
      resolve(img);
    };

    img.onerror = (error) => {
      URL.revokeObjectURL(url); // Clean up even if it fails
      reject(error);
    };

    img.src = url;
  });
};

export const isValidImageUrl = (url: string | undefined | null): boolean => {
  if (!url) return false;
  const cleanUrl = url.split("?")[0].toLowerCase();

  return (
    cleanUrl.endsWith(".jpg") ||
    cleanUrl.endsWith(".jpeg") ||
    cleanUrl.endsWith(".png")
  );
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const formatFileSize = (sizeInBytes: number): string => {
  if (sizeInBytes >= 1024 * 1024) {
    return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`;
  } else if (sizeInBytes >= 1024) {
    return `${(sizeInBytes / 1024).toFixed(2)} KB`;
  }
  return `${sizeInBytes} B`;
};

/**----------FORMATTING RELATED----------*/

export const stripMarkdown = (markdown: string): string => {
  // Convert markdown to HTML
  const html = marked(markdown);
  // Remove HTML tags
  const plainTextWithEntities = (html as string).replace(/<\/?[^>]+(>|$)/g, "");
  // Decode HTML entities
  const plainText = he.decode(plainTextWithEntities);
  return plainText;
};

export const formatTime = (seconds: number, hrFormat = false): string => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");

  if (hrFormat) {
    const hrs = Math.floor(seconds / 3600)
      .toString()
      .padStart(2, "0");
    return `${hrs}:${minutes}:${secs}`;
  }

  return `${minutes}:${secs}`;
};

export const toIsoDateTime = (dateTimeString: Date): string => {
  const year = dateTimeString.getFullYear();
  const month = (dateTimeString.getMonth() + 1).toString().padStart(2, "0");
  const dateOfMonth = dateTimeString.getDate().toString().padStart(2, "0");
  const hour = dateTimeString.getHours().toString().padStart(2, "0");
  const minute = dateTimeString.getMinutes().toString().padStart(2, "0");

  return `${year}-${month}-${dateOfMonth}T${hour}:${minute}:00.000`;
};

export const formatCurrency = (
  value: string,
  hidden?: boolean,
  code = "PHP"
): string => {
  if (!value || value.trim() === "") return "-";

  // Keep digits and the first decimal point only
  const cleaned = value
    .replace(/[^\d.]/g, "")
    .replace(/^([^.]*)\.(.*)\./, "$1.$2");
  const numeric = parseFloat(cleaned) || 0;

  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: code || "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(numeric)
    // add space between the currency and amount
    .replace(/([^\d.,]+)/, "$1 ");

  return hidden ? formatted.replace(/[\d,.]/g, "*") : formatted;
};

export const formatDynamicCurrency = (
  raw: string | number | null | undefined,
  defaultCode = "PHP"
): string => {
  if (raw === null || raw === undefined || String(raw).trim() === "")
    return "-";

  let str = String(raw).trim();

  // Detect 3-letter currency code at the start (USD, PHP, etc.)
  const codeMatch = str.match(/^([A-Za-z]{3})/);
  const symbolMatch = str.match(/^([^\d.-]+)/);

  let code: string | null = null;
  let symbol: string | null = null;

  if (codeMatch) {
    code = codeMatch[1].toUpperCase();
    str = str.slice(3).trim(); // remove code from string
  } else if (symbolMatch) {
    symbol = symbolMatch[0].trim();
    str = str.slice(symbol.length).trim(); // remove symbol from string
  } else {
    code = defaultCode;
  }

  // Remove commas for parsing
  str = str.replace(/,/g, "");

  const numeric = parseFloat(str);
  if (isNaN(numeric)) return "-";

  // If there is a symbol, preserve it with a space
  if (symbol) {
    return `${symbol} ${numeric.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  // If there is a code (or default code), use formatCurrency to convert to symbol
  if (code) {
    return formatCurrency(String(numeric), false, code);
  }

  return "-"; // fallback
};

export const maskEmail = (email: string): string => {
  if (!email.includes("@")) return email; // Return as is if it's not a valid email

  const [username, domain] = email.split("@");

  if (username.length <= 2) {
    return `${username[0]}*@${domain}`; // Handle short usernames
  }

  const maskedUsername =
    username[0] +
    "*".repeat(username.length - 2) +
    username[username.length - 1];

  return `${maskedUsername}@${domain}`;
};

export const formatPhicNumber = (idNo: string) => {
  const formattedValue =
    idNo && !isEmpty(idNo)
      ? idNo.replace(/(\d{2})(\d{9})(\d{1})/, "$1-$2-$3")
      : "N/A";
  return formattedValue;
};

export const formatTINnumber = (idNo: string) => {
  if (!idNo || idNo.trim() === "") return "N/A";

  if (!/^\d+$/.test(idNo) || idNo.length < 9 || idNo.length > 12)
    return "Invalid TIN";

  return idNo.match(/.{1,3}/g)?.join("-") ?? idNo;
};

export const currencyMask = maskitoNumberOptionsGenerator({
  decimalSeparator: ".",
  thousandSeparator: ",",
  precision: 2,
  prefix: "",
  min: 0,
});

export const numberFieldParser = (numericString: string) => {
  return numericString && !isEmpty(numericString)
    ? parseFloat(numericString.replace(/,/g, ""))
    : 0;
};

export const formatContactNumber = (contactNumber: string) => {
  if (!contactNumber) return;

  return contactNumber.startsWith("0")
    ? `+63${contactNumber.slice(1)}`
    : `+63${contactNumber}`;
};

export const maskNumber = (text?: string): string => {
  if (!text) return "";

  const digits = text.replace(/\D/g, ""); // Only digits
  if (digits.length < 4) return text; // Not enough digits to mask

  const masked = "*".repeat(digits.length - 4) + digits.slice(-4);

  // Return in grouped format (optional): default 4-digit blocks
  return masked.replace(/(.{4})/g, "$1 ").trim();
};

export const formatCardNumber = (text?: string): string => {
  if (!text) return "";
  const digits = text.replace(/\D/g, "");
  const formatted = digits.match(/.{1,4}/g)?.join("-") ?? ""; // Group into blocks of 4 with hyphens

  return formatted;
};

export function formatToTitleCase(text: string | null | undefined): string {
  if (!text || typeof text !== "string") {
    return "";
  }

  return text
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatToTitleCaseExtensionName(
  text: string | null | undefined
): string {
  if (!text || typeof text !== "string") return "";
  if (
    text.toLowerCase() === "jr" ||
    text.toLowerCase() === "jr." ||
    text.toLowerCase() === "sr" ||
    text.toLowerCase() === "sr."
  ) {
    return text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  } else {
    return text.toUpperCase();
  }
}

export const formatCardNumberSpace = (cardNumber: string): string => {
  const cleaned = cardNumber.replace(/\D/g, "");
  return cleaned.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
};

export const formatValidDate = (
  date?: string | Date | null,
  format = DEFAULT_DATE_FORMAT
): string => {
  return dayjs(date).isValid() || !isEmpty(date)
    ? dayjs(date).format(format).toUpperCase()
    : "-";
};

/**----------MAPPING RELATED----------*/

export const getSearchDropdownValueMapper = (
  genericObject: iGenericLookUpObj
) => {
  return {
    value: genericObject.code,
    key: genericObject.code,
    label: genericObject.description,
  } as iFormSearchDropdownProps;
};

/**----------VALIDATION RELATED----------*/

export const emailValidation = (errMsg?: string) => {
  return {
    value: /^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
    message: errMsg || "Invalid email address", // custom error message
  };
};

export const tinValidation = (errMsg?: string) => {
  return {
    //value: /^[0-9]{12}$/,
    value: /^[0-9]{3}-[0-9]{3}-[0-9]{3}-[0-9]{3}$/,
    message: errMsg || "Invalid tax identification number.",
  };
};

export const salaryValidation = (errMsg?: string) => {
  return {
    value: /^(\d{1,3})(?:,\d{3})*(?:\.\d{1,2})?$/,
    message: errMsg || "Invalid salary.",
  };
};

export const emailValidateChars = (value: string) => {
  const repetitiveSpecialChars = /(\.\.|@@|__|--)/;
  return !repetitiveSpecialChars.test(value) || "Invalid email address";
};

export const renameFile = (file: File, newName: string): File => {
  // Extract the original file extension
  const dotIndex = file.name.lastIndexOf(".");
  const extension = dotIndex !== -1 ? file.name.slice(dotIndex) : "";

  // Create a new File object with the same content, type, and lastModified
  return new File([file], `${newName}${extension}`, {
    type: file.type,
  });
};

export const isControlKey = (e: React.KeyboardEvent): boolean => {
  const key = e.key;
  return (
    key === "Backspace" ||
    key === "Tab" ||
    key === "ArrowLeft" ||
    key === "ArrowRight" ||
    key === "Delete" ||
    key === "Enter" ||
    e.ctrlKey ||
    e.metaKey
  );
};

export const allowOnlyAlpha = (e: React.KeyboardEvent) => {
  const key = e.key;
  const isAlpha = /^[a-zA-Z\s]$/.test(key);

  if (!isAlpha && !isControlKey(e)) {
    e.preventDefault();
  }
};

export const handlePasteOnlyAlpha = (e: React.ClipboardEvent) => {
  const pasted = e.clipboardData.getData("text");
  const isValid = /^[a-zA-Z\s]+$/.test(pasted);

  if (!isValid) {
    e.preventDefault();
  }
};

export const allowOnlyCustomAlpha = (e: React.KeyboardEvent) => {
  const key = e.key;
  const isAllowedChar = /^[a-zA-ZñÑ\s.,'-]$/.test(key); // dash moved to the end

  if (!isAllowedChar && !isControlKey(e)) {
    e.preventDefault();
  }
};

export const handlePasteCustomAlpha = (e: React.ClipboardEvent) => {
  const pasted = e.clipboardData.getData("text");
  const isValid = /^[a-zA-ZñÑ\s.,'&-]+$/.test(pasted); // dash at end, no escape

  if (!isValid) {
    e.preventDefault();
  }
};

export const allowOnlyNumbers = (e: React.KeyboardEvent) => {
  const key = e.key;
  const isNumber = /^[0-9]$/.test(key);

  if (!isNumber && !isControlKey(e)) {
    e.preventDefault();
  }
};

export const handlePasteOnlyNumbers = (e: React.ClipboardEvent) => {
  const pasted = e.clipboardData.getData("text");
  const isValid = /^[0-9]+$/.test(pasted);

  if (!isValid) {
    e.preventDefault();
  }
};

export const allowAlphaNumericWithSymbols = (e: React.KeyboardEvent) => {
  const key = e.key;

  const isAllowedChar = /^[a-zA-ZñÑ0-9\s.,'&-]$/.test(key);

  if (!isAllowedChar && !isControlKey(e)) {
    e.preventDefault();
  }
};

export const handlePasteAlphaNumericWithSymbols = (e: React.ClipboardEvent) => {
  const pasted = e.clipboardData.getData("text");
  const isValid = /^[a-zA-ZñÑ0-9\s.,'&-]+$/.test(pasted);

  if (!isValid) {
    e.preventDefault();
  }
};

export const max21yrsOldDate = new Date(
  dayjs().subtract(18, "year").format(DEFAULT_DATE_FORMAT)
);

/**----------PARSING----------*/

export const parseNumber = (value: string): number | null => {
  const num = typeof value === "number" ? value : Number(value.trim());
  return Number.isFinite(num) ? num : null;
};

/**----------OTHERS----------*/

export const copyToClipboard = (text: string) => {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  const textarea = Object.assign(document.createElement("textarea"), {
    value: text,
    style: "position:fixed;opacity:0;",
  });

  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
  } catch (err) {
    console.error("Clipboard fallback failed", err);
  }

  document.body.removeChild(textarea);
};

/**----------PAYOR-RELATED----------*/
export const payorConfigByCode = (code: string) => {
  // Flag
  const codes = Object.values(PAYORS).map((payor) => payor.code);
  const isPayor = codes.includes(code.toUpperCase());

  // CSS Class
  const codeLowerCase = code.toLowerCase();
  const payorCssClass = isPayor ? `payor ${codeLowerCase}` : "";

  return {
    isPayor,
    cssClass: payorCssClass,
  };
};

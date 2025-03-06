import { marked } from "marked";
import he from "he";
import { S3Client, PutObjectCommand, ObjectCannedACL } from "@aws-sdk/client-s3";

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


export const awsUploadFileToS3 = async ({
  file,
  prefix
}: {
  file: File | null;
  prefix: string;
}) => {

  const REGION = import.meta.env.VITE_APP_AWS_S3_REGION;
  const BUCKET_NAME = import.meta.env.VITE_APP_AWS_S3_BUCKET_NAME;
  const ACCESS_KEY_ID = import.meta.env.VITE_APP_AWS_S3_ACCESS_KEY_ID;
  const SECRET_ACCESS_KEY = import.meta.env.VITE_APP_AWS_S3_SECRET_ACCESS_KEY;
  const PREFIX_PATH = import.meta.env.VITE_APP_AWS_S3_PREFIX_PATH;
  const S3_BATCH_UPLOAD_BASE_URL = import.meta.env.VITE_APP_AWS_S3_BASE_URL;

  const s3Client = new S3Client({
    region: REGION,
    credentials: {
      accessKeyId: ACCESS_KEY_ID,
      secretAccessKey: SECRET_ACCESS_KEY,
    },
  });

  if (!file) {
    console.error("Please select a file first.");
    return;
  } else if (!prefix) {
    console.error("Please provide path destination.");
    return;
  }

  // Define the S3 key (path in the bucket)
  const fileKey = `${PREFIX_PATH}${prefix}/${file.name}`;

  try {

    // Convert file to ArrayBuffer then to Uint8Array
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    const acl: ObjectCannedACL = "public-read";

    // Set up the command parameters
    const params = {
      Bucket: BUCKET_NAME,
      Key: fileKey,
      Body: uint8Array,
      ContentType: file.type,
      ACL: acl,
    };

    // Create and send the PutObjectCommand
    const command = new PutObjectCommand(params);

    await s3Client.send(command);


    return {
      fileUrl: S3_BATCH_UPLOAD_BASE_URL + "/" + fileKey,
      filename: file.name
    }
  } catch (error) {
    console.error("Error uploading file:", error);
  }
};

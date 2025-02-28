// import { iResponseProvinces } from "../types/User/location";
// import { doPost, getRequestHeaders } from "../api/api";

// import React, { useState } from "react";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// const USER_API_URL = import.meta.env.VITE_USER_API_URL;

// AWS configuration (This should be placed on ENV file)
export const S3_BATCH_UPLOAD_BASE_URL = "https://mediflex-upload.s3.ap-southeast-1.amazonaws.com";
export const BATCH_UPLOAD_PREFIX_PATH = "batch_upload_template/";
const REGION = "ap-southeast-1";
const BUCKET_NAME = "mediflex-upload";
const ACCESS_KEY_ID = "AKIAWBRGX6ABDU4HHVGK";
const SECRET_ACCESS_KEY = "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";

// Create an S3 client instance
const s3Client = new S3Client({
  region: REGION,
  credentials: {
    accessKeyId: ACCESS_KEY_ID,
    secretAccessKey: SECRET_ACCESS_KEY,
  },
});

export const awsUploadFileToS3 = async ({
  file,
}: {
  file: File | null;
}) => {

  if (!file) {
    console.warn("Please select a file first.");
    return;
  }

  // Define the S3 key (path in the bucket)
  const fileKey = `${BATCH_UPLOAD_PREFIX_PATH}${file.name}`;



  try {

      // Convert file to ArrayBuffer then to Uint8Array
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

    // Set up the command parameters
    const params = {
      Bucket: BUCKET_NAME,
      Key: fileKey,
      Body: uint8Array,
      ContentType: file.type,
    };
    // Create and send the PutObjectCommand
    const command = new PutObjectCommand(params);

    // await s3Client.send(command);

    const presignedUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

    // ito pre ung output
    console.info(presignedUrl);
    // setUploadStatus("Upload successful!");
  } catch (error) {
    console.error("Error uploading file:", error);
    // setUploadStatus("Upload failed. Check the console for details.");
  }
};

import { doPost, doPut, getRequestHeaders } from "src/api/api";
import {
  DownloadFileRequest,
  DownloadFileResponse,
  GenerateUploadPresignedUrlBulkRequest,
  GenerateUploadPresignedUrlRequest,
  GenerateUploadPresignedUrlResponse,
} from "types/Global/aws";
import { UploadedFile } from "types/Global/file";
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const generateUploadPresignedUrlBulk = async (
  data: GenerateUploadPresignedUrlBulkRequest
) => {
  const url = `${USER_API_URL}/aws/generate/presigned-url/upload/bulk`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data: { ...data } });

  return response.data as GenerateUploadPresignedUrlResponse[];
};

export const uploadFiles = async (
  presignedUploadUrlReq: GenerateUploadPresignedUrlRequest[],
  files: File[],
  maxRetries = 3
): Promise<UploadedFile[]> => {
  const baseDelay = 200;
  let attempt = 0;

  while (attempt <= maxRetries) {
    try {
      // Get pre-signed URL from backend
      const presignedUrlData = await generateUploadPresignedUrlBulk({
        files: presignedUploadUrlReq,
      });

      const filesByFileName: Record<string, File> = Object.fromEntries(
        files
          .filter((file) => file.name?.trim() && file)
          .map((file) => [file.name, file])
      );

      // Upload directly via presigned upload URL
      const uploadedFiles = await Promise.all(
        presignedUrlData.map(
          async (item: GenerateUploadPresignedUrlResponse) => {
            const file = filesByFileName[item.fileName];

            if (!file) return null;

            const headers = await getRequestHeaders();
            headers["Content-Type"] = file.type;
            await doPut({ url: item.uploadUrl, headers, data: file });

            // Get the S3 Object URL of the file (removing query params from the presigned URL)
            const url = new URL(item.uploadUrl);
            const s3ObjectUrl = url.origin + url.pathname;

            return {
              filename: file.name,
              filepath: s3ObjectUrl,
            };
          }
        )
      );

      if (uploadedFiles.includes(null)) {
        attempt = maxRetries;
        throw new Error("Unexpected error: Missing uploaded files");
      }

      return uploadedFiles as UploadedFile[];
    } catch (error) {
      attempt++;
      if (attempt > maxRetries) {
        throw new Error("Unable to upload files");
      }

      // Wait before retrying (exponential backoff)
      const delay = baseDelay * 2 ** (attempt - 1); // 200ms, 400ms, 800ms...
      console.warn(`Retrying in ${delay}ms...`);
      await new Promise((res) => setTimeout(res, delay));
    }
  }

  return [] as UploadedFile[];
};

export const downloadFile = async (data: DownloadFileRequest) => {
  const url = `${USER_API_URL}/aws/generate/presigned-url/download`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data: { ...data } });

  return response.data as DownloadFileResponse;
};

export const viewFile = async (data: DownloadFileRequest) => {
  const url = `${USER_API_URL}/aws/generate/presigned-url/view`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data: { ...data } });

  return response.data as DownloadFileResponse;
};

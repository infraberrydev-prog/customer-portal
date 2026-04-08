/** Constant */
export const BUCKET_NAME = import.meta.env.VITE_APP_AWS_S3_BUCKET_NAME;
export const REGION = import.meta.env.VITE_APP_AWS_S3_REGION;

/** Interface */
export interface GenerateUploadPresignedUrlRequest {
  fileName: string;
  fileType: string;
  targetPath: string;
  targetSubPath: string;
  isPublic: boolean;
}

export interface GenerateUploadPresignedUrlBulkRequest {
  files: GenerateUploadPresignedUrlRequest[];
}

export interface GenerateUploadPresignedUrlResponse {
  fileName: string;
  uploadUrl: string;
  filePath: string;
}

export interface DownloadFileRequest {
  fileUrl: string;
}
export interface DownloadFileResponse {
  url: string;
}

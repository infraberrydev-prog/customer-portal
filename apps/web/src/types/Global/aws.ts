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

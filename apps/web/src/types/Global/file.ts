export interface FileWithUrl extends File {
  file: File;
  url: string;
  id: string;
  name: string;
  size: number;
  progress: number;
}

export interface UploadedFile {
  filename: string;
  filepath: string;
}

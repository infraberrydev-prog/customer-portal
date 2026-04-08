import { uploadFiles } from "services/aws";
import { CUSTOMER_PORTAL_S3_PREFIX } from "types/Global/constants";
import { renameFile } from "utils/lib/common";

export const uploadLinkedIds = async (
  memberExternalId: string,
  idType: string | number,
  idPhotoFront?: File,
  idPhotoBack?: File
) => {
  // Validations
  if (!idPhotoFront && !idPhotoBack) {
    throw new Error("Missing ID Images");
  }

  // Build file data
  const LABEL_FRONT = "front";
  const LABEL_BACK = "back";

  const now = new Date().toISOString();
  const filesWithLabel = [
    idPhotoFront && {
      label: LABEL_FRONT,
      file: idPhotoFront,
    },
    idPhotoBack && {
      label: LABEL_BACK,
      file: idPhotoBack,
    },
  ].filter(Boolean) as { label: string; file: File }[];

  const files: File[] = [];
  const toUploadFiles = filesWithLabel.map((item) => {
    const newFilename = `${item.label}_${idType}_${memberExternalId}_${now}`;

    // Request data for file upload via presigned upload URL
    const file = renameFile(item.file, newFilename);
    files.push(file);

    // Request data for generating presigned upload URL
    return {
      fileName: file.name,
      fileType: file.type,
      targetPath: CUSTOMER_PORTAL_S3_PREFIX.linkedIds,
      targetSubPath: memberExternalId,
      isPublic: false,
    };
  });

  // Upload files
  const uploadedFiles = await uploadFiles(toUploadFiles, files);
  const frontId = uploadedFiles.find((f) => f.filename.includes(LABEL_FRONT));
  const backId = uploadedFiles.find((f) => f.filename.includes(LABEL_BACK));

  if (!frontId && !backId) {
    throw new Error("Missing uploaded IDs");
  }
  return { frontId, backId };
};

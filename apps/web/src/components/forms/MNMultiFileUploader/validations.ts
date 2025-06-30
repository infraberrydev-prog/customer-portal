import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import {
  convertBase64ToUint8Array,
  fileToBase64,
  loadImage,
} from "utils/lib/common";

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

// TODO: refactor this to validator
export const isCorruptFile = async (file: File) => {
  let isCorrupt = false;

  // Image
  if (file.type.includes("image")) {
    try {
      await loadImage(file);
    } catch {
      isCorrupt = true;
    }
  }
  // PDF
  else if (file.type.includes("pdf")) {
    const dataAsBase64 = await fileToBase64(file);
    const dataAsUint8Array = convertBase64ToUint8Array(dataAsBase64);

    try {
      const loadedPdf = await getDocument({ data: dataAsUint8Array }).promise;
      await loadedPdf.getPage(1);
    } catch (e: unknown) {
      if (
        typeof e === "object" &&
        e !== null &&
        "message" in e &&
        typeof (e as { message: unknown }).message === "string"
      ) {
        const message = (e as { message: string }).message;
    
        if (message.toLowerCase().includes("password")) {
          isCorrupt = false;
        } else {
          isCorrupt = true;
        }
      } else {
        isCorrupt = true;
      } //to check: catch line may be reworked depending on how should mediflex handle uploading password protected files
    }
  }
  // add else if for other type

  return isCorrupt;
};

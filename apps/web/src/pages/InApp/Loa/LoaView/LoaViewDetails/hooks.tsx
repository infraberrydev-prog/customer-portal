import { isEmpty } from "lodash";
import { useEffect } from "react";
import { useDownloadFile, useViewFile } from "utils/hooks/useFile";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

interface ApprovedDocument {
  filename: string;
  fileUrl: string;
}

type FileParam = ApprovedDocument | null;

export const useViewLoa = (approvedDocument: FileParam) => {
  return useAccessLOAFile(approvedDocument);
};

export const useDownloadLOA = (approvedDocument: FileParam) => {
  return useAccessLOAFile(approvedDocument, false);
};

const useAccessLOAFile = (
  approvedDocument: FileParam,
  isView: boolean = true
) => {
  const query = isView ? useViewFile : useDownloadFile;

  const { data, refetch, isFetching, isError } = query({
    fileUrl: approvedDocument?.fileUrl || "",
  });

  useMNDisplayError({
    isError,
    error: null,
    showUnexpectedErrorMessage: true,
  });

  useEffect(() => {
    if (!isEmpty(data) && data.url) {
      window.open(data.url, "_blank");
    }
  }, [data]);

  const onAccess = () => {
    refetch();
  };

  return { onAccess, isFetching };
};

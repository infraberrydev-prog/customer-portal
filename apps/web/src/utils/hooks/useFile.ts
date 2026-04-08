import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";

import { downloadFile, viewFile } from "services/aws";
import { DownloadFileRequest } from "types/Global/aws";

export const useDownloadFile = (req: DownloadFileRequest) => {
  return useQuery({
    queryKey: ["DOWNLOAD_FILE", req],
    queryFn: () => downloadFile(req),
    enabled: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    gcTime: 0,
  });
};

export const useViewFile = (data: DownloadFileRequest, isNoCache = true) => {
  const cacheOptions = isNoCache
    ? {
        staleTime: Infinity,
        gcTime: 0,
        enabled: false,
      }
    : { enabled: !isEmpty(data) };

  const query = useQuery({
    queryKey: ["VIEW_FILE", data],
    queryFn: () => {
      if (isEmpty(data) || !data.fileUrl) {
        return null;
      }
      return viewFile(data);
    },
    refetchOnWindowFocus: false,
    ...cacheOptions,
  });

  return query;
};

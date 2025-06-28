import { useQuery } from "@tanstack/react-query";

export const useFileSize = (filePath: string | undefined) => {
  return useQuery({
    queryKey: ["file-size", filePath],
    queryFn: async () => {
      if (!filePath) return 0;

      const response = await fetch(filePath, { method: "HEAD" });
      const size = Number(response.headers.get("Content-Length")) || 0;
      return size;
    },
    enabled: !!filePath,
    staleTime: Infinity,
    retry: 0,
  });
};

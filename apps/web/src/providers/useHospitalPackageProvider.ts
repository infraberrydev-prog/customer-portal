import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useHospitalPackageStore } from "../stores/global/provider";
import { isEmpty, isNull } from "lodash";
import { getProviders } from "../services/kpp/provider";
import { shallow } from "zustand/shallow";

const useHospitalPackageProvider = () => {
  const [setHospitalProviders, searchProvider, setLoadingProviders] =
    useHospitalPackageStore(
      (state) => [
        state.setHospitalProviders,
        state.searchProvider,
        state.setLoadingProviders,
      ],
      shallow
    );

  const { data: respHospitalProviders, isLoading } = useQuery({
    queryKey: ["GET_ALL_LOCATIONS", searchProvider],
    queryFn: async () => {
      if (isNull(searchProvider) || isEmpty(searchProvider)) return null;
      const resp = await getProviders({
        searchValue: searchProvider,
      });
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useEffect(() => {
    setLoadingProviders(isLoading);
  }, [isLoading]);

  useEffect(() => {
    if (respHospitalProviders) {
      setHospitalProviders(respHospitalProviders?.data);
    } else {
      setHospitalProviders([]);
    }
  }, [respHospitalProviders]);
};

export default useHospitalPackageProvider;

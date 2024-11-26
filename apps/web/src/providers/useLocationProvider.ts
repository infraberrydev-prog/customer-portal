import { useQuery } from "@tanstack/react-query";
import { useLocationStore } from "../stores/global/location";
import { getProvincesWithCities } from "../services/location";
import { useEffect } from "react";

const useLocationProvider = () => {
  const [setProvinces] = useLocationStore((state) => [state.setProvinces]);

  const { data: respLocations } = useQuery({
    queryKey: ["GET_ALL_LOCATIONS"],
    queryFn: async () => {
      const resp = await getProvincesWithCities({});
      return resp;
    },
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (respLocations) {
      setProvinces(respLocations?.data);
    }
  }, [respLocations]);
};

export default useLocationProvider;

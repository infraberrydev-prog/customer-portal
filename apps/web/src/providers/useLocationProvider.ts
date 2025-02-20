import { useQuery } from "@tanstack/react-query";
import { useLocationStore } from "../stores/global/location";
import { useEffect } from "react";
import { shallow } from "zustand/shallow";
import { getProvinces } from "../services/location";

const useLocationProvider = () => {
  const [setProvinces] = useLocationStore(
    (state) => [state.setProvinces],
    shallow
  );

  const { data: respLocations } = useQuery({
    queryKey: ["GET_ALL_LOCATIONS"],
    queryFn: async () => {
      const resp = await getProvinces({});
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

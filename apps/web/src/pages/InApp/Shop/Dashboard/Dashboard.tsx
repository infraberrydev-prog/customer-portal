import { useEffect, useState } from "react";

import { IonSpinner } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";

import { getDashboardUrls, QUERY_KEY } from "services/shop/dashboard";

import "./Dashboard.scss";
import { useAuthStore } from "stores/global/auth";
import { useReferralsStore } from "../store";

const Dashboard = () => {
  const { authUser } = useAuthStore();
  const { defaultCatalog } = useReferralsStore();

  const [loadedFrames, setLoadedFrames] = useState<number[]>([]);
  const [failedFrames, setFailedFrames] = useState<number[]>([]);

  const handleFrameLoad = async (index: number) => {
    setLoadedFrames((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const handleFrameError = async (index: number) => {
    setFailedFrames((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const { data, isLoading, refetch } = useQuery({
    queryKey: [
      QUERY_KEY.getDashboardUrls,
      authUser?.profile.id,
      defaultCatalog,
    ],
    queryFn: async () => {
      if (!authUser?.profile.id) return null;
      return getDashboardUrls(authUser.profile.id, defaultCatalog.name);
    },
    enabled: !!authUser?.profile.id,
    retry: 1,
  });

  useEffect(() => {
    setLoadedFrames([]);
  }, [data]);

  useEffect(() => {
    if (!data?.expiresAt) return;

    const now = new Date();
    const expiry = new Date(data.expiresAt);

    const bufferMs = 60 * 1000;

    const msUntilExpiry = expiry.getTime() - now.getTime();

    if (msUntilExpiry <= bufferMs) {
      // If expired or about to expire soon, delay refetch by buffer to avoid rapid loops
      const timer = setTimeout(() => {
        refetch();
      }, bufferMs);

      return () => clearTimeout(timer);
    }

    // Normal timer to refetch at expiry time minus buffer
    const timer = setTimeout(() => {
      refetch();
    }, msUntilExpiry - bufferMs);

    return () => clearTimeout(timer);
  }, [data, refetch]);

  return (
    <div className="shop-dashboard-container">
      {isLoading ? (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      ) : !isEmpty(data) && data ? (
        data?.embedUrls?.map((url: string, i: number) => (
          <div className="iframe-container" key={i}>
            {!loadedFrames.includes(i) ? (
              <IonSpinner color="primary" className="loaded" key={i} />
            ) : failedFrames.includes(i) ? (
              <p>Failed to load dashboard.</p>
            ) : (
              <></>
            )}
            <iframe
              src={url}
              onLoad={() => handleFrameLoad(i)}
              onError={() => handleFrameError(i)}
              className={`${
                !loadedFrames.includes(i) || failedFrames.includes(i)
                  ? "mn-display-none"
                  : ""
              }`}
            />
          </div>
        ))
      ) : (
        // Fallback for no data fetched
        <p>No data</p>
      )}
    </div>
  );
};

export default Dashboard;

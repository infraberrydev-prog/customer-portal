import { useEffect, useState } from "react";

import { IonSpinner } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";

import { getDashboardUrls, QUERY_KEY } from "services/shop/dashboard";
import {
  ALL_DASHBOARD_IDS,
  DASHBOARD_IDS_WITH_BRAND_NAME_FILTER,
  GetDashboardUrlsResponse,
} from "types/Shop/dashboard";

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

  const { data, isLoading } = useQuery({
    queryKey: [
      QUERY_KEY.getDashboardUrls,
      authUser?.profile?.referrerCode,
      defaultCatalog.name,
    ],
    queryFn: async (): Promise<GetDashboardUrlsResponse | null> => {
      const referrerCode = authUser?.profile?.referrerCode ?? "";

      // Dashboard with brand_name filter
      // Context: Separate request and filter to ensure dashboards without brand/catalog filtering still display all data.
      const dataFilterByBrandName = await getDashboardUrls(
        DASHBOARD_IDS_WITH_BRAND_NAME_FILTER,
        referrerCode,
        defaultCatalog.name
      );
      // Dashboard without brand_name filter
      const dataAllBrandName = await getDashboardUrls(
        ALL_DASHBOARD_IDS.filter(
          (id) => !DASHBOARD_IDS_WITH_BRAND_NAME_FILTER.includes(id)
        ),
        referrerCode
      );

      const earlierExpireAt = dataFilterByBrandName?.expiresAt;
      const urls = [...(dataAllBrandName?.embedUrls || [])];
      const filterByBrandNameUrls = dataFilterByBrandName?.embedUrls || [];

      // The URLs are not ordered according to the Figma design due to different filter data.
      // This ensures the dashboard widgets are displayed in the following order:
      // 1. MY_EARNINGS
      // 2. KPI
      // 3. REFERRALS_PER_PRODUCT --> included in DASHBOARD_IDS_WITH_BRAND_NAME_FILTER which has different filter
      // 4. REFERRALS_LIST
      if (!isEmpty(urls) && urls.length > 1) {
        urls.splice(urls.length - 1, 0, ...filterByBrandNameUrls);
      } else {
        urls.push(...filterByBrandNameUrls);
      }

      return { embedUrls: urls, expiresAt: earlierExpireAt };
    },
    enabled: !!authUser?.profile?.referrerCode && !!defaultCatalog.name,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    setLoadedFrames([]);
  }, [data]);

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

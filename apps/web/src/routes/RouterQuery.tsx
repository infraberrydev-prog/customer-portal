import { createBrowserRouter, RouterProvider } from "react-router-dom";

import PrivateRoutes from "./PrivateRoute";
import PublicRoutes from "./PublicRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const queryClient = new QueryClient();

const RouterQuery = () => {
  const router = createBrowserRouter([...PrivateRoutes(), ...PublicRoutes()]);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
};

export default RouterQuery;

import { useQuery } from "@tanstack/react-query";
import APIClient from "../../services/api-client";
import platforms from "../../data/platforms";
import ms from "ms";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

const apiClient = new APIClient<Platform>("/platforms/lists/parents");

const usePlatform = () =>
  useQuery({
    queryKey: ["platforms"],
    queryFn: () => apiClient.getAll(),
    staleTime: ms("24h"),
    initialData: {
      count: platforms.length,
      next: null,
      results: platforms,
    },
    initialDataUpdatedAt: 0,
  });

export default usePlatform;

import { useQuery } from "@tanstack/react-query";
import APIClient from "../../services/api-client";
import type { FetchResponse } from "../../services/api-client";
import platforms from "../../data/platforms";
import type { platform } from "./useGames";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}
const apiClient = new APIClient<platform>("/platforms/lists/parents");
const usePlatform = () =>
  useQuery({
    queryKey: ["platforms"],
    queryFn: apiClient.getAll,
    staleTime: 24 * 60 * 60 * 1000,
    initialData: {
      count: platforms.length,
      results: platforms,
    },
    //initialDataUpdatedAt: 0,
  });

export default usePlatform;

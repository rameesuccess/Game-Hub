import type { FetchResponse } from "../../services/api-client";
import type { GameQuery } from "../../types/GameQuery";

import { useQuery } from "@tanstack/react-query";
import APIClient from "../../services/api-client";

export interface platform {
  id: number;
  name: string;
  slug: string;
}
const apiClient = new APIClient<Game>("/games");
export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: { platform: platform }[];
  metacritic: number;
  rating_top: number;
  rating: number;
}

const useGames = (gameQuery: GameQuery) =>
  useQuery<FetchResponse<Game>, Error>({
    queryKey: ["games", gameQuery],
    queryFn: () =>
      apiClient.getAll({
        params: {
          genres: gameQuery.genre?.id,
          parent_platforms: gameQuery.platform?.id,
          ordering: gameQuery.sortOrder,
          search: gameQuery.SearchText,
        },
      }),
  });

export default useGames;

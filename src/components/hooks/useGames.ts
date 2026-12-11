import useData from "./useData";
import type { GameQuery } from "../../types/GameQuery";
import type { Platform } from "./usePlatforms";

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number;
  rating_top: number;
  rating: number;
}

const useGames = (gameQuery: GameQuery) =>
  useData<Game>(
    "/games",
    {
      params: {
        genres: gameQuery.genre?.id,
        platforms: gameQuery.platform?.id,
        ordering: gameQuery.sortOrder,
        search: gameQuery.SearchText,
      },
    },
    [
      gameQuery.genre?.id,
      gameQuery.platform?.id,
      gameQuery.sortOrder,
      gameQuery.SearchText,
    ],
  );

export default useGames;

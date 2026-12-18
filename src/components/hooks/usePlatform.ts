import type { GameQuery } from "../../types/GameQuery";
import useGenere from "./useGenere";
import usePlatform from "./usePlatforms";

const useGameLookup = (gameQuery: GameQuery) => {
  const { data: genres } = useGenere();
  const { data: platforms } = usePlatform();

  const genre = genres?.results.find((genre) => genre.id === gameQuery.genreId);

  const platform = platforms?.results.find(
    (platform) => platform.id === gameQuery.platformId,
  );

  return { genre, platform };
};

export default useGameLookup;

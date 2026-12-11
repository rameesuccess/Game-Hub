import type { Genre } from "../components/hooks/useGenere";
import type { Platform } from "../components/hooks/usePlatforms";

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
  sortOrder: string;
  SearchText: string;
}

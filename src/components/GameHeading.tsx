import { Heading } from "@chakra-ui/react";
import type { GameQuery } from "../types/GameQuery";
import useGameLookup from "./hooks/usePlatform";

interface Props {
  gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: Props) => {
  const { genre, platform } = useGameLookup(gameQuery);

  const heading = `${platform?.name || ""} ${genre?.name || ""} Games`;

  return (
    <Heading as="h1" marginY={3} fontSize="5xl">
      {heading}
    </Heading>
  );
};

export default GameHeading;

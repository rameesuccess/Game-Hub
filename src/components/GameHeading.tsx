import { Heading } from "@chakra-ui/react";
import type { GameQuery } from "../types/GameQuery";
interface props {
  gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: props) => {
  const heading = `${gameQuery.platformId || ""} ${gameQuery.genreId || ""} Games`;
  return (
    <Heading as="h1" marginY={2} fontSize="5xl">
      {heading}
    </Heading>
  );
};

export default GameHeading;

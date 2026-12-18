import { Grid, GridItem, Flex, Show, Box } from "@chakra-ui/react";
import { useState } from "react";
import NavBar from "./components/NabBar";
import GameGrid from "./components/GameGrid";
import GenereList from "./components/GenereList";
import PlatformSelector from "./components/PlatformSelector";
import type { GameQuery } from "./types/GameQuery";
import SortSelector from "./components/SortSelector";
import GameHeading from "./components/GameHeading";

function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>({});

  const updateGameQuery = (updates: Partial<GameQuery>) => {
    setGameQuery((currentQuery) => ({
      ...currentQuery,
      ...updates,
    }));
  };

  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`,
      }}
      templateColumns={{
        base: "1fr",
        lg: "200px 1fr",
      }}
    >
      <GridItem area="nav">
        <NavBar onSearch={(searchText) => updateGameQuery({ searchText })} />
      </GridItem>

      <Show above="lg">
        <GridItem area="aside" paddingX="5">
          <GenereList
            selectedGenreId={gameQuery.genreId}
            onSelectGenre={(genre) => updateGameQuery({ genreId: genre.id })}
          />
        </GridItem>
      </Show>

      <GridItem area="main">
        <Box paddingX={10}>
          <GameHeading gameQuery={gameQuery} />

          <Flex gap="5" marginBottom={5}>
            <PlatformSelector
              selectedPlatformId={gameQuery.platformId}
              onSelectPlatform={(platform) =>
                updateGameQuery({ platformId: platform.id })
              }
            />

            <SortSelector
              sortOrder={gameQuery.sortOrder ?? ""}
              onSelectSortOrder={(sortOrder) => updateGameQuery({ sortOrder })}
            />
          </Flex>
        </Box>

        <GameGrid gameQuery={gameQuery} />
      </GridItem>
    </Grid>
  );
}

export default App;

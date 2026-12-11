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
  const [gameQuery, setGameQuery] = useState<GameQuery>({
    genre: null,
    platform: null,
    sortOrder: "",
    SearchText: "",
  });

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
        <NavBar
          onSearch={(searchText) =>
            setGameQuery((currentQuery) => ({
              ...currentQuery,
              SearchText: searchText,
            }))
          }
        />
      </GridItem>

      <Show above="lg">
        <GridItem area="aside" paddingX="5">
          <GenereList
            selectedGenre={gameQuery.genre}
            onSelectGenre={(genre) =>
              setGameQuery((currentQuery) => ({
                ...currentQuery,
                genre,
              }))
            }
          />
        </GridItem>
      </Show>

      <GridItem area="main">
        <Box paddingX={10}>
          <GameHeading gameQuery={gameQuery} />

          <Flex gap="5" marginBottom={5}>
            <PlatformSelector
              selectedPlatform={gameQuery.platform}
              onSelectPlatform={(platform) =>
                setGameQuery((currentQuery) => ({
                  ...currentQuery,
                  platform,
                }))
              }
            />

            <SortSelector
              sortOrder={gameQuery.sortOrder}
              onSelectSortOrder={(sortOrder) =>
                setGameQuery((currentQuery) => ({
                  ...currentQuery,
                  sortOrder,
                }))
              }
            />
          </Flex>
        </Box>

        <GameGrid gameQuery={gameQuery} />
      </GridItem>
    </Grid>
  );
}

export default App;

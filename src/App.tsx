import { Grid, GridItem, Show } from "@chakra-ui/react";
import { useState } from "react";
import Genre from "./components/hooks/useGenere";
import NavBar from "./components/NabBar";
import GameGrid from "./components/GameGrid";
import GenereList from "./components/GenereList";
import PlatformSelector from "./components/PlatformSelector";
import type { Platform } from "./components/hooks/usePlatforms";

function App() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null,
  );

  const [selectedGenre, setSelectedGenre] = useState<
    ReturnType<typeof Genre>["data"][number] | null
  >(null);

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
        <NavBar />
      </GridItem>

      <Show above="lg">
        <GridItem area="aside" paddingX="5">
          <GenereList
            selectedGenre={selectedGenre}
            onSelectGenre={setSelectedGenre}
          />
        </GridItem>
      </Show>

      <GridItem area="main">
        <PlatformSelector
          selectedPlatform={selectedPlatform}
          onSelectPlatform={setSelectedPlatform}
        />

        <GameGrid
          selectedPlatform={selectedPlatform}
          selectedGenre={selectedGenre}
        />
      </GridItem>
    </Grid>
  );
}

export default App;

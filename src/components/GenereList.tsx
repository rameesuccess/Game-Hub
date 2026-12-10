import { HStack, Image, List, ListItem, Text } from "@chakra-ui/react";
import useGenres from "./hooks/useGenere";
const GenereList = () => {
  const { data } = useGenres();
  function getCropedImageUrl(image_background: string): string | undefined {
    return image_background.replace("/media/", "/media/crop/600/400/");
  }

  return (
    <List>
      {data.map((genre) => (
        <ListItem key={genre.id} paddingY={3}>
          <HStack>
            <Image
              boxSize="32px"
              borderRadius={8}
              src={getCropedImageUrl(genre.image_background)}
            />
            <Text fontSize="lg">{genre.name}</Text>
          </HStack>
        </ListItem>
      ))}
    </List>
  );
};

export default GenereList;

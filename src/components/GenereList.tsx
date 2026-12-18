import {
  Button,
  Heading,
  HStack,
  Image,
  List,
  ListItem,
  Spinner,
} from "@chakra-ui/react";
import useGenres from "./hooks/useGenere";

type Genre = NonNullable<
  ReturnType<typeof useGenres>["data"]
>["results"][number];

interface Props {
  selectedGenreId?: number;
  onSelectGenre: (genre: Genre) => void;
}
const getCroppedImageUrl = (imageBackground: string): string => {
  return imageBackground.replace("/media/", "/media/crop/600/400/");
};

const GenereList = ({ selectedGenreId, onSelectGenre }: Props) => {
  const { data, isLoading, error } = useGenres();

  if (error) return null;
  if (isLoading) return <Spinner />;
  if (!data) return null;

  return (
    <>
      <Heading fontSize="2xl" marginBottom="3">
        Genres
      </Heading>

      <List>
        {data.results.map((genre) => {
          const isSelected = genre.id === selectedGenreId;

          return (
            <ListItem key={genre.id} paddingY={3}>
              <HStack>
                <Image
                  boxSize="32px"
                  borderRadius={8}
                  objectFit="cover"
                  src={getCroppedImageUrl(genre.image_background)}
                  alt={genre.name}
                />

                <Button
                  whiteSpace="normal"
                  textAlign="left"
                  color={isSelected ? "red.400" : "inherit"}
                  fontWeight={isSelected ? "bold" : "normal"}
                  fontSize="lg"
                  variant="link"
                  onClick={() => onSelectGenre(genre)}
                >
                  {genre.name}
                </Button>
              </HStack>
            </ListItem>
          );
        })}
      </List>
    </>
  );
};

export default GenereList;

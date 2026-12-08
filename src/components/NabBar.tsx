import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/logo.jpg";
const NabBar = () => {
  return (
    <HStack>
      <Image src={logo} boxSize="60px" />
      <text>navbar</text>
    </HStack>
  );
};

export default NabBar;

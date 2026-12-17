import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { BsNintendoSwitch, BsGlobe } from "react-icons/bs";
import { HStack, Icon } from "@chakra-ui/react";
import type { IconType } from "react-icons";
import type { Platform } from "./hooks/usePlatforms";

export interface Props {
  platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: BsNintendoSwitch,
    mac: FaApple,
    linux: FaLinux,
    android: FaAndroid,
    ios: MdPhoneIphone,
    web: BsGlobe,
  };

  const colorMap: { [key: string]: string } = {
    pc: "blue.400",
    playstation: "blue.600",
    xbox: "green.500",
    nintendo: "red.500",
    mac: "gray.400",
    linux: "yellow.500",
    android: "green.400",
    ios: "gray.300",
    web: "teal.400",
  };

  return (
    <HStack marginY={10}>
      {platforms.map((platform) => {
        const slug = (platform as Platform & { slug?: string }).slug;
        const color = (slug && colorMap[slug]) || "gray.500";

        return (
          <Icon
            key={platform.id}
            as={slug ? iconMap[slug] : undefined}
            color={color}
            fill={color}
          />
        );
      })}
    </HStack>
  );
};

export default PlatformIconList;

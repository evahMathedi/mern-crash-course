import { Container, HStack } from "@chakra-ui/react";
import { Flex, Text, Button } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { CiSquarePlus } from "react-icons/ci";
import { ColorModeButton, useColorMode } from "./color-mode";
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Container maxW={"1140px"} px={4}>
      <Flex
        h={16}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={{
          base: "column",
          sm: "row",
        }}
      >
        <Text
          as={RouterLink}
          to="/"
          fontSize={{ base: "22px", sm: "28px" }}
          fontWeight="bold"
          textTransform="uppercase"
          textAlign="center"
          bgGradient="to-r"
          bgClip="text"
          gradientFrom="cyan.400"
          gradientTo="blue.500"
          _hover={{ textDecoration: "none" }}
        >
          Product Store 🛒
        </Text>

        <HStack spacing={2} alignItems={"center"}>
          <Button as={RouterLink} to="/create">
            <CiSquarePlus fontSize={20} />
          </Button>
          <ColorModeButton onClick={toggleColorMode}>
            {colorMode === "light" ? <IoMoon /> : <LuSun size="20" />}
          </ColorModeButton>
        </HStack>
      </Flex>
    </Container>
  );
};
export default Navbar;

import React from 'react'
import { Container, Flex, Text, HStack, Button } from "@chakra-ui/react";
import { FaPlusSquare } from "react-icons/fa";
import { useColorMode, useColorModeValue } from "./ui/color-mode";
import { LuMoon, LuSun } from "react-icons/lu";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { colorMode,toggleColorMode } = useColorMode();
  //const {products} = useProductStore();
  return (
    <Container maxW={"1140px"} px={4}bg={useColorModeValue("red.900, green.900")} >
      <Flex h={16} alignItems={"center"} justifyContent={"space-between"} flexDirection={{ base:"column", sm: "row"}}>
        <Text
        fontSize={{ base: "22", sm: "28"}}
        fontWeight={"bold"}
        textTransform={"uppercase"}
        textAlign={"center"}
        bgGradient={"linear(to-r, Cyan.400, blue.500)"}//
        bgClip={"text"}
        color={"teal.600"}
        >
        <Link to={"/"}> Product Store</Link>
        </Text>
        <HStack spacing={2} alignItems={"center"}>
          <Link to={"/create"}> 
            <Button>
              <FaPlusSquare fontSize={"20"}  />
            </Button>
          </Link>
          <Button onClick={toggleColorMode}>
            {colorMode === "light" ? <LuMoon /> : <LuSun /> }
          </Button>
        </HStack>
        
      </Flex>
      
    </Container>
    
  )
}

export default Navbar

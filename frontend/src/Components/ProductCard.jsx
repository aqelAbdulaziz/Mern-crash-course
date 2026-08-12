import { Box, Heading, HStack, IconButton, Image, Text } from '@chakra-ui/react'
import { LuPencil, LuTrash2 } from 'react-icons/lu'
import { useColorModeValue } from './ui/color-mode'

const ProductCard = ({ product }) => {
    const textColor =  useColorModeValue('gray.600', 'gray.200');
    const bg= useColorModeValue('white', 'gray.800');
  return (
    <Box
    shadow={"lg"}
    rounded={"lg"}
    overflow={"hidden"}
    transition={"all 0.3s"}
    _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
    bg={bg}
    >
        <Image src={product.image} alt={product.name} w={"full"} h={48} objectFit={"cover"} />
  
    <Box p={4}> 
    <Heading as= 'h3' size='md' mb={2}>   
        {product.name}
    </Heading>
    <Text fontSize='xl' fontWeight='bold' color={textColor} mb={4}>
      ${product.price}
    </Text>
    <HStack spacing={2}>
        <IconButton aria-label="Edit product" colorPalette="blue">
          <LuPencil />
        </IconButton>
        <IconButton aria-label="Delete product" colorPalette="red">
          <LuTrash2 />
        </IconButton>
    </HStack>
    </Box>
    </Box>
    
  )
}

export default ProductCard

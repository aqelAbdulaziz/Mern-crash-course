import { Box, Button, CloseButton, Dialog, Heading, HStack, IconButton, Image, Input, Portal, Text, useDisclosure, VStack } from '@chakra-ui/react'
import { LuPencil, LuTrash2 } from 'react-icons/lu'
import { useColorModeValue } from './ui/color-mode'
import { useProductStore } from '../store/product'
import { useState } from 'react'




const ProductCard = ({ product }) => {
  
    const handleUpdatedProduct = async (pid, updatedProduct) => {
      const {success, message} = await updateProduct(pid, updatedProduct);
      onClose();
      if(!success) {
        alert(`Error: ${message}`);
      }else{
        alert(`Success: ${message}`);
      }
    };
    const textColor =  useColorModeValue('gray.600', 'gray.200');
    const bg= useColorModeValue('white', 'gray.800');
    const { deleteProduct, updateProduct } = useProductStore();
    const [updatedProduct, setUpdatedProduct] = useState(product);
    const handleDeleteProduct = async (pid) => { 
      const { success, message } = await deleteProduct(pid);
      alert(`${success ? "Success" : "Error"}: ${message}`);
    }
    const { open, onOpen, setOpen, onClose } = useDisclosure();
    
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
        <IconButton aria-label="Edit product" colorPalette="blue" onClick={onOpen}>
          <LuPencil />
        </IconButton>
        <IconButton aria-label="Delete product" colorPalette="red" onClick={() => handleDeleteProduct(product._id)}>
          <LuTrash2 />
        </IconButton>
    </HStack>
    </Box>
    <Dialog.Root open={open} onOpenChange={(details) => setOpen(details.open)}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Edit Product</Dialog.Title>
            </Dialog.Header>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
            <Dialog.Body>
              <VStack gap={4}>

           <Input
            placeholder='Product Name'
            name='name'
            value={updatedProduct.name}
            onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value})}
            />

            <Input
            placeholder='Price'
            name='price'
            type='number'
            value={updatedProduct.price}
            onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value})}
            />
           
            <Input
            placeholder='Image URL'
            name='image'
            value={updatedProduct.image}
            onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value})}
            />
              </VStack>
            </Dialog.Body>
            <Dialog.Footer>
              <Button colorPalette="blue" onClick={ () => handleUpdatedProduct(product._id, updatedProduct)}>
                Save Changes
              </Button>
              <Button variant="ghost" onClick={onClose}>
                Cancel
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
    </Box>
    
  )
}

export default ProductCard

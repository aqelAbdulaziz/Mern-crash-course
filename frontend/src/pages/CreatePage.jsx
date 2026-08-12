
import { useState } from 'react';
import {
  VStack,
  Heading,
  Box,
  Container,
  Input,
  Button,
  Stack,
} from '@chakra-ui/react';
import { useColorModeValue } from '../Components/ui/color-mode';
import { useProductStore } from '../store/product';

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
  });

  const { createProduct } = useProductStore();
  
  const handleAddProduct = async () => {
    const { success, message } = await createProduct(newProduct);
    if (!success) return alert(`Error: ${message}`);
    alert(message);
    
    setNewProduct({ name: '', price: '', image: '' });
  };
  return (
    <Container maxW="container.sm">
      <Stack spacing={8}>
        <Heading as="h1" size="2xl" textAlign="center" mb={8}>
        Create New Product
        </Heading>
        <Box
          w="full"
          bg={useColorModeValue('white', 'gray.700')}
          p={6}
          rounded="lg"
          shadow="md"
        >
          <VStack spacing={4}>
           <Input
							placeholder='Product Name'
							name='name'
							value={newProduct.name}
							onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
						/>
            <Input
              placeholder="Price"
              name="price"
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <Input
              placeholder="Image URL"
              name="image"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            />
            <Button colorScheme="blue" onClick={handleAddProduct} w="full">
              Create Product
            </Button>
          </VStack>
        </Box>
      </Stack>
    </Container>
  );
};

export default CreatePage
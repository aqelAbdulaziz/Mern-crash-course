import { Box} from "@chakra-ui/react";
import { Routes, Route } from "react-router-dom";
import CreatePage from "./pages/CreatePage";
import HomePage from "./pages/HomePage";
import Navbar from "./Components/Navbar";
import { useColorModeValue } from "./Components/ui/color-mode";
//import { useProductStore } from "./store/product";

function App() {
  const pageBg = useColorModeValue("gray.50", "gray.900");
  const pageText = useColorModeValue("gray.800", "whiteAlpha.900");
  //const {products} = useProductStore();

  return (
    <>
      <Box minH={"100vh"} bg={pageBg} color={pageText}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </Box>
    </>
  )
}

export default App

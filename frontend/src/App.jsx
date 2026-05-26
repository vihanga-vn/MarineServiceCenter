import { Box, useColorModeValue } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";
import { useEffect } from "react";

import CreatePage from "./pages/CreatePage";
import InventoryReport from "./pages/InventoryReport";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar"; 
import ShopCategory from "./pages/UserInterface/ShopCategory";
import ProductDetailsPage from "./pages/UserInterface/ProductDetailsPage";
import CartItems from "./pages/UserInterface/CartItems";
import LoginPage from "./pages/credentials/LoginPage";
import RegisterPage from "./pages/credentials/RegisterPage";
import { useAuthStore } from "./store/auth";
import { useCartStore } from "./store/cart";
import RequestPage from "./pages/UserInterface/RequestPage";
import Services from "./pages/UserInterface/Services";
import AboutUs from "./pages/UserInterface/AboutUs";

function App() {
  const { hydrate, user, token } = useAuthStore();
  const { fetchCart, clear } = useCartStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (user && token) {
      fetchCart();
    } else {
      clear();
    }
  }, [user, token, fetchCart, clear]);

  return (
    <Box minH={"100vh"} bgGradient={useColorModeValue("linear(to-r, #E6F4FC 20%, #F7F7F7 80%)", "linear(to-r, #030330 20% , #1C1C3D 80%)")}>                     
      <Navbar />
      <Routes>
        <Route path="/" element={user && user.role === "admin" ? <HomePage /> : <ShopCategory />} />
        <Route path="/create" element={<CreatePage/>} />
        <Route path="/inventory-report" element={<InventoryReport/>} />
        <Route path="/shopcategory" element={<ShopCategory/>} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/cartitems" element={<CartItems/>} />
        <Route path="/Loginpage" element={<LoginPage/>} />
        <Route path="/Registerpage" element={<RegisterPage/>} />
        <Route path="/request/:id" element={<RequestPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/aboutUs" element={<AboutUs />} />
      </Routes>
    </Box> 
  );
}

export default App

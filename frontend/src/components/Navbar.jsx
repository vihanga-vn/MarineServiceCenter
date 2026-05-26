import React, { useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, Button, Container, Flex, HStack, Text, useColorMode, Menu, MenuButton, MenuList, MenuItem, Portal } from "@chakra-ui/react";
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";
import cart_icon_light from "./Assets/cart_icon.png";
import cart_icon_dark from "./Assets/cart_icon_dark.png";
import "./Navbar.css";
import { useAuthStore } from "../store/auth";
import { useCartStore } from "../store/cart";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const { user, logout } = useAuthStore();
  const { items, fetchCart } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user, fetchCart]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const handleLogout = () => {
    logout(); // clears token/user/cart via store
    navigate("/"); // redirect to home; change to "/LoginPage" if preferred
  };

  return (
    <Container
      maxW="full"
      px={7}
      py={1}
      top={0}
      zIndex={50}
      w="100%"
      borderBottom="0.3px solid #babaff"
      position="sticky"
      bg={colorMode === "light" ? "white" : "black"}
    >
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        flexDir={{ base: "column", sm: "row" }}
      >
        <Text
          fontSize={{ base: "15px", sm: "23px", md: "27px", lg: "31px", xl: "35px" }}
          fontWeight="bold"
          textTransform="uppercase"
          textAlign={{ base: "center", md: "left" }}
          bgGradient="linear(to-r, cyan.500, blue.600)"
          bgClip="text"
          lineHeight="short"
        >
          <Link to="/">⚓ Marine Service Center</Link>
        </Text>

        <HStack
          as="nav"
          display={{ base: "none", sm: "flex" }}
          spacing={{ sm: 4, md: 6, lg: 12 }}
          fontSize={{ base: "sm", sm: "md", md: "lg", lg: "lg" }}
        >
          <Link to="/shopcategory"><Text className="nav-link">SPARE PARTS</Text></Link>
          <Link to="/services" ><Text className="nav-link">SERVICES</Text></Link>
          <Link to="/aboutUs" ><Text className="nav-link">ABOUT US</Text></Link>
        </HStack>

        <HStack spacing={4} alignItems="center">
          {!user && (
            <Button
              as={Link}
              to="/LoginPage"
              bg="#3182ce"
              color="white"
              px={7}
              py={2}
              borderRadius="50px"
              _hover={{ bg: "#2b6cb0" }}
              border="none"
            >
              Sign In
            </Button>
          )}

          {user && (
            <>
              <Menu placement="bottom-end" isLazy>
                <MenuButton as={Button} variant="outline" rightIcon={<span style={{ fontSize: "12px" }}>▼</span>}>
                  {user.name}
                </MenuButton>
                <Portal>
                  <MenuList zIndex={2000}>
                    <MenuItem onClick={handleLogout}>Log out</MenuItem>
                  </MenuList>
                </Portal>
              </Menu>
              {/* Fallback logout button in case dropdown is blocked in some browsers */}
              <Button variant="ghost" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}

          <Box position="relative">
            <Link to="/cartitems">
              <img
                src={colorMode === "light" ? cart_icon_light : cart_icon_dark}
                alt="Cart"
                style={{ width: "35px", height: "35px" }}
              />
            </Link>
            {totalItems > 0 && <Box className="nav-cart-count">{totalItems}</Box>}
          </Box>

          <Button onClick={toggleColorMode}>
            {colorMode === "light" ? <IoMoon /> : <LuSun size="20" />}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;

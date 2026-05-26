import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Heading,
  Text,
  Input,
  Button,
  VStack,
  Image,
  useToast,
} from "@chakra-ui/react";
import { useProductStore } from "../../store/product";
import { useAuthStore } from "../../store/auth";

const RequestPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const { products, fetchProducts } = useProductStore();
  const { user } = useAuthStore();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Block access if not logged in
  useEffect(() => {
    if (!user) {
      toast({
        title: "Please log in",
        status: "warning",
        isClosable: true,
      });
      navigate("/LoginPage");
    }
  }, [user, navigate, toast]);

  // Fetch products
  useEffect(() => {
    if (user) fetchProducts();
  }, [fetchProducts, user]);

  // Find selected product
  useEffect(() => {
    if (!user || products.length === 0) return;
    const found = products.find((p) => p._id === id);
    setProduct(found || null);
  }, [products, id, user]);

  const handleProceed = () => {
    if (!user) {
      navigate("/LoginPage");
      return;
    }

    const phone = "94755546813"; // 👉 Your WhatsApp number

    const message = `
    Hello, I want to request the following item:

    Product: ${product.name}
    Part Number: ${product.partNumber}
    Quantity: ${quantity}

    My Details:
    User Name: ${user.name}
    Email: ${user.email}
    `;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    toast({
      title: "Redirecting to WhatsApp...",
      status: "success",
      isClosable: true,
    });

    window.open(url, "_blank");
  };

  if (!product) {
    return (
      <Box textAlign="center" mt={10}>
        <Text fontSize="xl">Product not found.</Text>
      </Box>
    );
  }

  return (
    <Box maxW="600px" mx="auto" mt={10} p={6} boxShadow="md" borderRadius="md">
      <VStack spacing={6} align="stretch">
        <Heading size="lg" textAlign="center">
          Product Request
        </Heading>

        <Image
          src={product.image}
          alt={product.name}
          maxH="200px"
          objectFit="contain"
          mx="auto"
        />

        <Text fontWeight="bold">{product.name}</Text>
        <Text color="gray.600">Part No: {product.partNumber}</Text>

        <Box>
  <Text mb={1} fontWeight="semibold">
    Requested Quantity
  </Text>

  <Box display="flex" alignItems="center" gap={3}>
    <Button
      onClick={() => setQuantity(q => Math.max(1, q - 1))}
      colorScheme="gray"
      size="sm"
    >
      -
    </Button>

    <Text fontSize="lg" fontWeight="bold">
      {quantity}
    </Text>

    <Button
      onClick={() => setQuantity(q => q + 1)}
      colorScheme="gray"
      size="sm"
    >
      +
    </Button>
  </Box>
  </Box>
  
        <Box>
          <Text mb={1} fontWeight="semibold">
            We will contact you through WhatsApp. Please ensure your number is active.
          </Text>
        </Box>

        <Button colorScheme="green" onClick={handleProceed}>
          Proceed Request (WhatsApp)
        </Button>
      </VStack>
    </Box>
  );
};

export default RequestPage;

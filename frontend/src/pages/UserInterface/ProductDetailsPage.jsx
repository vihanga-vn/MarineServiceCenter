import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useProductStore } from "../../store/product";
import Breadcrum from "../../components/UserInterface/Breadcrum";
import {Box,Image,Heading,Text,Input,Button,VStack,useToast, SimpleGrid, Divider, Badge, HStack} from "@chakra-ui/react";
import ProductCard from "../../components/ProductCard";
import security from "../../Components/Assets/security.png"; 
import return_box from "../../Components/Assets/return_box.png"; 
import free_shipping from "../../Components/Assets/free_shipping.png"; 
import './CSS/ProductDetailsPage.css'
import { useAuthStore } from "../../store/auth";
import { useCartStore } from "../../store/cart";
import { useNavigate } from "react-router-dom";

const ProductDetailsPage = () => {

  const { id } = useParams(); 
  const { products, fetchProducts } = useProductStore();
  const [product, setProduct] = useState(null);
  const [selectedQty, setSelectedQty] = useState(1);
  const toast = useToast();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { addItem } = useCartStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (products.length > 0) {
      const found = products.find((p) => p._id === id);
      setProduct(found || null);
    }
  }, [products, id]);

  const handleAddToCart = async () => {
    if (!product) return;

    if (!user) {
      toast({
        title: "Please sign in",
        description: "Login to save items to your personal cart.",
        status: "info",
        isClosable: true,
      });
      navigate("/LoginPage");
      return;
    }

    if (selectedQty <= 0 || selectedQty > product.quantity) {
      toast({
        title: "Invalid Quantity",
        description: `Please select a quantity between 1 and ${product.quantity}`,
        status: "warning",
        isClosable: true,
      });
      return;
    }

    const { success, message } = await addItem({
      productId: product._id,
      quantity: selectedQty,
    });

    toast({
      title: success ? "Added to Cart" : "Unable to add",
      description: success
        ? `${selectedQty} x ${product.name} added to your cart.`
        : message,
      status: success ? "success" : "error",
      isClosable: true,
    });
  };

  const handleSearchWeb = () => {
    if (!product || !product.partNumber) return;
    const query = encodeURIComponent(product.partNumber);
    const url = `https://www.google.com/search?q=${query} about`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!product) {
    return (
      <Box className="product-details-container">
        <Text fontSize="xl" textAlign="center" mt={10}>
          Product not found.
        </Text>
      </Box>
    );
  }

  return (
    <Box className="product-details-container">
      <Breadcrum product={product} />
      <Box className="product-details-card" mx="auto">
        <VStack>
          <Image src={product.image} alt={product.name} className="product-image" />

          {product.description && (
            <Text className="product-description" align="center" mt={5}>{product.description}</Text>
          )}

          <Button variant="outline" colorScheme="blue" mt={10} onClick={handleSearchWeb}>
            Search Web for more info
          </Button>

        </VStack>

        <VStack align="start" spacing={4} className="product-info">
          <HStack spacing={3} align="center">
            <Heading size="lg">{product.name}</Heading>
            <Badge colorScheme="red">{product.category || "Uncategorized"}</Badge>
          </HStack>
          <Text><strong>Part No:</strong> {product.partNumber}</Text>
          <Text><strong>Company:</strong> {product.company}</Text>
          <Text><strong>Available:</strong> {product.quantity}</Text>
          <Text className="product-price">Rs. {product.price}</Text>
          

          <Box className="quantity-box">
            <Text fontWeight="bold">Select Quantity:</Text>
            <Input
              type="number"
              value={selectedQty}
              min={1}
              max={product.quantity}
              onChange={(e) => setSelectedQty(Number(e.target.value))}
              className="quantity-input"
            />
          </Box>

          <Button
            colorScheme="blue"
            onClick={handleAddToCart}
            isDisabled={product.quantity === 0}
          >
            {product.quantity > 0 ? "Add to Cart" : "Out of Stock"}
          </Button>

          <Button
            colorScheme="cyan"
            mt={1}
            onClick={() => {
              if (!user) {
                toast({
                  title: "Please log in",
                  description: "Login to make a product request.",
                  status: "info",
                  isClosable: true,
                });
                navigate("/LoginPage");
              } else {
                navigate(`/request/${product._id}`);
              }
            }}
          >
            Make A Request
          </Button>


          
        </VStack>

        <Box className="Description">
          <Image src={free_shipping} alt="Security" style={{ width: "40px", height: "40px" }} className="descriptionimage" />
          <Text className="textTopic">Free shipping on all orders over $149.</Text>
          <Text className="text"> We ship worldwide with free shipping on orders over $149 to the United States and express options for all orders.</Text>

          <Image src={security} alt="Security" style={{ width: "40px", height: "40px" }} className="descriptionimage"/>
          <Text className="textTopic">Secure & safe payment</Text>
          <Text className="text"> We guarantee the security of all transactions via Braintree. We also offer financing options with PayPal Pay Later.</Text>

          <Image src={return_box} alt="Security" style={{ width: "40px", height: "40px" }} className="descriptionimage" />
          <Text className="textTopic">Return within 90 days</Text>
          <Text className="text"> We accept returns within 90 days of receipt. Please see our return page for full return policy details.</Text>
        </Box>
      </Box>
      {/* Related products by category */}
      <Box mt={10} mx="auto">
        <Divider mb={6} />
        <Heading size="lg" mb={4} align="center">Related Products</Heading>
        <SimpleGrid mt={10} mb={10} columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
          {products
            .filter((p) => p._id !== product._id && (p.category || "") === (product.category || ""))
            .slice(0, 8)
            .map((p) => (
              <ProductCard key={p._id} product={p} hideActions={true} />
            ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default ProductDetailsPage;

import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  Select,
  useColorModeValue,
  useToast,
  VStack,
  FormControl,
  FormLabel
} from "@chakra-ui/react";
import { useState } from "react";
import { useProductStore } from "../store/product";

// Reusable floating input component
const FloatingInput = ({ label, value, onChange, name, type = "text", ...props }) => {
  const bg = useColorModeValue("white", "gray.800");
  return (
    <FormControl position="relative" w="full">
      <FormLabel
        htmlFor={name}
        position="absolute"
        top={value ? "-8px" : "50%"}
        left="12px"
        transform={value ? "translateY(0)" : "translateY(-50%)"}
        fontSize={value ? "sm" : "md"}
        color={value ? "blue.500" : "gray.500"}
        bg={bg}
        px="2"
        borderRadius="md"
        transition="all 0.2s ease"
        pointerEvents="none"
      >
        {label}
      </FormLabel>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        // Make the text vertically centered and give extra space for floating label
        py="6"
        pt={value ? "6" : "6"} // consistent
        {...props}
      />
    </FormControl>
  );
};

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
    partNumber: "",
    company: "",
    category: "",
    quantity: "",
    description: "",
  });

  const toast = useToast();
  const { createProduct, fetchProducts } = useProductStore();
  const categories = ["PowerHead", "Electronical", "Gearbox", "BracketUnit", "FuelSystem"];

  const handleAddProduct = async () => {
    // Trim values
    const name = newProduct.name.trim();
    const partNumber = newProduct.partNumber.trim();
    const company = newProduct.company.trim();
    const image = newProduct.image.trim();
    const quantity = parseInt(newProduct.quantity); // convert string to number
    const price = parseFloat(newProduct.price);

    // Product Name validation
    const nameRegex = /^[A-Za-z0-9\s\-&,./()]+$/;
    if (!name || name.length < 3) {
      toast({
        title: "Validation",
        description: "Product name must be at least 3 characters long",
        status: "warning",
        isClosable: true,
      });
      return;
    }
    if (!nameRegex.test(name)) {
      toast({
        title: "Validation",
        description:
          "Product name contains invalid characters (only letters, numbers, spaces, -, &, /, () are allowed)",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    // Part Number validation
    const partNumberRegex = /^[A-Za-z0-9\-]+$/;
    if (!partNumber) {
      toast({
        title: "Validation",
        description: "Part number is required",
        status: "warning",
        isClosable: true,
      });
      return;
    }
    if (!partNumberRegex.test(partNumber)) {
      toast({
        title: "Validation",
        description: "Part number format is invalid (only letters, numbers, - and / allowed)",
        status: "warning",
        isClosable: true,
      });
      return;
    }
    if (partNumber.length >= 20) {
      toast({
        title: "Validation",
        description: "Part number must be less than 20 characters",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    // Price validation
    if (isNaN(price) || price <= 0) {
      toast({
        title: "Validation",
        description: "Please enter a valid price greater than 0",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    // Quantity validation
    if (isNaN(quantity) || quantity <= 0) {
      toast({
        title: "Validation",
        description: "Please enter how many available in your stock",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    // Image URL validation
    const urlRegex = /^(https?:\/\/.*\.(?:png|jpg|jpeg|webp))$/i;
    if (image && !urlRegex.test(image)) {
      toast({
        title: "Validation",
        description: "Image URL must be a valid link ending with .jpg, .png, .jpeg or .webp",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    // Company validation
    const companyRegex = /^[A-Za-z\s.&]+$/;
    if (!company) {
      toast({
        title: "Validation",
        description: "Company name is required",
        status: "warning",
        isClosable: true,
      });
      return;
    }
    if (!companyRegex.test(company)) {
      toast({
        title: "Validation",
        description:
          "Company name contains invalid characters (only letters, spaces, . and & allowed)",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    // Category validation
    if (!newProduct.category) {
      toast({
        title: "Validation",
        description: "Please select a category",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    // If all validations pass → send to store/backend
    const { success, message } = await createProduct({
      ...newProduct,
      name,
      partNumber,
      company,
      image,
      price,
      quantity,
    });

    if (!success) {
      toast({
        title: "Error",
        description: message,
        status: "error",
        isClosable: true,
      });
    } else {
      toast({
        title: "Success",
        description: message,
        status: "success",
        isClosable: true,
      });

      if (typeof fetchProducts === "function") fetchProducts();
      setNewProduct({
        name: "",
        price: "",
        image: "",
        partNumber: "",
        company: "",
        category: "",
        quantity: "",
        description: "",
      });
    }
  };

  const handlePartNumberChange = (e) => {
    const rawValue = e.target.value;
    const sanitized = rawValue.replace(/[^A-Za-z0-9\-]/g, "");
    const limited = sanitized.slice(0, 19);
    setNewProduct({ ...newProduct, partNumber: limited });
  };

  return (
    <Container maxW={"container.sm"} mt={9}>
      <VStack spacing={8}>
        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={5}>
          Create New Product
        </Heading>

        <Box
          w={"full"}
          bg={useColorModeValue("white", "gray.800")}
          p={6}
          rounded={"lg"}
          shadow={"md"}
        >
          <VStack spacing={6}>
            <FloatingInput
              label="Product Name"
              name="name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <FloatingInput
              label="Part Number"
              name="partNumber"
              value={newProduct.partNumber}
              onChange={handlePartNumberChange}
              maxLength={19}
            />
            <FloatingInput
              label="Price"
              name="price"
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <FloatingInput
              label="Image URL"
              name="image"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            />
            <FloatingInput
              label="Company"
              name="company"
              value={newProduct.company}
              onChange={(e) => setNewProduct({ ...newProduct, company: e.target.value })}
            />
            <FloatingInput
              label="Description"
              name="description"
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            />
            <Select
              placeholder="Select category"
              value={newProduct.category}
              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
            <FloatingInput
              label="Quantity"
              name="quantity"
              value={newProduct.quantity}
              onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
            />

            <Button colorScheme="blue" onClick={handleAddProduct} w="full">
              Add Product
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default CreatePage;

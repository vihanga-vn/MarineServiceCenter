import { Box, Button, Container, Heading, Input, useColorModeValue, useToast, VStack, FormControl, FormLabel, Text, Link, HStack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth"; // ✅ correct path

// Floating Input Component
const FloatingInput = ({ label, value, onChange, name, type = "text" }) => {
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
        pt="6"
        pb="6"
      />
    </FormControl>
  );
};

const LoginPage = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const { login, loading } = useAuthStore();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      toast({
        title: "Validation Error",
        description: "All fields are required",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    const { success, message } = await login(form);

    toast({
      title: success ? "Success" : "Error",
      description: message,
      status: success ? "success" : "error",
      isClosable: true,
    });

    // ✅ Redirect on success based on role
    if (success) {
      const currentUser = useAuthStore.getState().user;
      if (currentUser && currentUser.role === "admin") {
        navigate("/");
      } else {
        navigate("/shopcategory");
      }
    }
  };

  return (
    <Container maxW="container.sm" mt={12}>
      <VStack spacing={8}>
        <Heading size="2xl">Login</Heading>

        <Box
          w="full"
          bg={useColorModeValue("white", "gray.800")}
          p={6}
          rounded="lg"
          shadow="md"
        >
          <VStack spacing={6}>
            <FloatingInput
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <FloatingInput
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

          <Button colorScheme="blue" w="full" onClick={handleLogin} isLoading={loading}>
            Login
          </Button>

            <HStack spacing={2} justify="center">
                <Text fontWeight="bold">Don't have an account?</Text>
                <Link
                    as={RouterLink}
                    to="/Registerpage" // your registration route
                    color="blue.500" // link color
                    fontWeight="semibold"
                    _hover={{ textDecoration: "underline" }}
                >Register here</Link>
            </HStack>

          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default LoginPage;

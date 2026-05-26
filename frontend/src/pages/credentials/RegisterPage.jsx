import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  useToast,
  useColorModeValue,
  VStack,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { useState } from "react";
import { useAuthStore } from "../../store/auth";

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

const RegisterPage = () => {
  const toast = useToast();
  const { register, loading } = useAuthStore();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      toast({
        title: "Validation",
        description: "All fields are required",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    const { success, message } = await register(form);

    toast({
      title: success ? "Success" : "Error",
      description: message,
      status: success ? "success" : "error",
      isClosable: true,
    });
  };

  return (
    <Container maxW="container.sm" mt={12}>
      <VStack spacing={8}>
        <Heading size="2xl">Register</Heading>

        <Box
          w="full"
          bg={useColorModeValue("white", "gray.800")}
          p={6}
          rounded="lg"
          shadow="md"
        >
          <VStack spacing={6}>
            <FloatingInput
              label="Full Name"
              name="name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <FloatingInput
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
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

            <Button colorScheme="blue" w="full" onClick={handleRegister} isLoading={loading}>
              Register
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default RegisterPage;

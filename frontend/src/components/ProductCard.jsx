import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Box,
  Heading,
  HStack,
  IconButton,
  Image,
  Text,
  useToast,
} from "@chakra-ui/react";
import { useProductStore } from "../store/product";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product, hideActions = false }) => {
  const [updatedProduct, setUpdatedProduct] = useState(product);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { deleteProduct, updateProduct } = useProductStore();
  const toast = useToast();
  const navigate = useNavigate();
  const categories = [
    "PowerHead",
    "Electronical",
    "Gearbox",
    "BracketUnit",
    "FuelSystem",
  ];

  const handleDeleteProduct = async (pid) => {
    const { success, message } = await deleteProduct(pid);
    toast({
      title: success ? "Success" : "Error",
      description: message,
      status: success ? "success" : "error",
      duration: 3000,
      isClosable: true,
    });
  };

  // allowed control keys
  const controlKeys = [
    "Backspace",
    "Delete",
    "Tab",
    "ArrowLeft",
    "ArrowRight",
    "Home",
    "End",
  ];

  // block unwanted chars
  const handleNameKeyDown = (e) => {
    if (controlKeys.includes(e.key)) return;
    if (!/^[A-Za-z0-9 \-&,./()]$/.test(e.key)) e.preventDefault();
  };
  const handlePartNumberKeyDown = (e) => {
    if (controlKeys.includes(e.key)) return;
    if (!/^[A-Za-z0-9\-\/]$/.test(e.key)) e.preventDefault();
  };
  const handleCompanyKeyDown = (e) => {
    if (controlKeys.includes(e.key)) return;
    if (!/^[A-Za-z\s.&]+$/.test(e.key)) e.preventDefault();
  };

  // update product with validations
  const handleUpdateProduct = async (pid, updatedProduct) => {
    const name = updatedProduct.name.trim();
    const partNumber = updatedProduct.partNumber.trim();
    const company = updatedProduct.company.trim();
    const image = updatedProduct.image.trim();
    const price = parseFloat(updatedProduct.price);
    const quantity = parseInt(updatedProduct.quantity, 10);

    if (!name || name.length < 3) {
      toast({
        title: "Validation",
        description:
          "Product name must be at least 3 characters long and contain only valid characters",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    if (!partNumber) {
      toast({
        title: "Validation",
        description:
          "Part number format is invalid (only letters, numbers, - and / allowed)",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    if (isNaN(price) || price <= 0) {
      toast({
        title: "Validation",
        description: "Price must be a number greater than 0",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    if (isNaN(quantity) || quantity < 0) {
      toast({
        title: "Validation",
        description: "Quantity must be a number greater than or equal to 0",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    if (!company) {
      toast({
        title: "Validation",
        description:
          "Company name contains invalid characters (only letters, spaces, . and & allowed)",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    if (!updatedProduct.category) {
      toast({
        title: "Validation",
        description: "Please select a category",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    const urlRegex = /^(https?:\/\/.*\.(?:png|jpg|jpeg|webp))$/i;
    if (image && !urlRegex.test(image)) {
      toast({
        title: "Validation",
        description: "Image URL must end with .jpg, .png, .jpeg, or .webp",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    const { success, message } = await updateProduct(pid, {
      ...updatedProduct,
      name,
      partNumber,
      company,
      image,
      price,
      quantity,
    });

    toast({
      title: success ? "Success" : "Error",
      description: success
        ? "Product updated successfully"
        : message,
      status: success ? "success" : "error",
      duration: 3000,
      isClosable: true,
    });
    if (success) setIsModalOpen(false);
  };

  const handleCardClick = () => {
    navigate(`/product/${product._id}`);
  };

  return (
    <Box
      shadow="lg"
      rounded="lg"
      overflow="hidden"
      w="275px"
      h="430px"
      bg="#50577441"
      cursor="pointer"
      onClick={handleCardClick}
    >
      <Image src={product.image} alt={product.name} h={48} w="full" />
      <Box p={4}>
        <Heading as="h3" size="md" mb={2}>
          {product.name}
        </Heading>
        <Text fontWeight="bold">Part No: {product.partNumber}</Text>
        <Text fontWeight="bold">Rs.{product.price}</Text>
        <Text fontWeight="bold">{product.company}</Text>
        <Text fontWeight="bold">Availability:{product.quantity}</Text>
        <Text fontSize="sm" mb={4}>
          Category: {product.category || "Uncategorized"}
        </Text>

        {!hideActions && (
          <HStack spacing={2}>
            <IconButton
              icon={<EditIcon />}
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              colorScheme="blue"
            />
            <IconButton
              icon={<DeleteIcon />}
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteProduct(product._id);
              }}
              colorScheme="red"
            />
          </HStack>
        )}
      </Box>

      {isModalOpen && (
  <div className="modal-overlay" onClick={(e) => e.stopPropagation()}>
    <div className="modal" onClick={(e) => e.stopPropagation()}>
      <h2>Update Product</h2>

      <div className="field">
        <label>Product Name</label>
        <input
          type="text"
          value={updatedProduct.name}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              name: e.target.value,
            })
          }
          onKeyDown={handleNameKeyDown}
        />
      </div>

      <div className="field">
        <label>Part Number</label>
        <input
          type="text"
          value={updatedProduct.partNumber}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              partNumber: e.target.value,
            })
          }
          onKeyDown={handlePartNumberKeyDown}
        />
      </div>

      <div className="field">
        <label>Price</label>
        <input
          type="number"
          value={updatedProduct.price}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              price: e.target.value,
            })
          }
        />
      </div>

      <div className="field">
        <label>Image URL</label>
        <input
          type="text"
          value={updatedProduct.image}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              image: e.target.value,
            })
          }
        />
      </div>

      <div className="field">
        <label>Description</label>
        <input
          type="text"
          value={updatedProduct.description || ""}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              description: e.target.value,
            })
          }
        />
      </div>

      <div className="field">
        <label>Company</label>
        <input
          type="text"
          value={updatedProduct.company}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              company: e.target.value,
            })
          }
          onKeyDown={handleCompanyKeyDown}
        />
      </div>

      <div className="field">
        <label>Category</label>
        <select
          value={updatedProduct.category || ""}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              category: e.target.value,
            })
          }
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Quantity</label>
        <input
          type="number"
          value={updatedProduct.quantity}
          onChange={(e) =>
            setUpdatedProduct({
              ...updatedProduct,
              quantity: e.target.value,
            })
          }
        />
      </div>

      <div className="modal-buttons">
        <button
          onClick={() => handleUpdateProduct(product._id, updatedProduct)}
        >
          Update
        </button>
        <button className="cancel" onClick={() => setIsModalOpen(false)}>
          Cancel
        </button>
      </div>
    </div>
  </div>
)}

    </Box>
  );
};

export default ProductCard;

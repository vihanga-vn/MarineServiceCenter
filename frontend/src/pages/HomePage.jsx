import { Container, SimpleGrid, Text, VStack, Select, Button, HStack ,useColorModeValue, Input, Alert, AlertIcon, CloseButton } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import { PlusSquareIcon } from "@chakra-ui/icons";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
	const { fetchProducts, products } = useProductStore();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [showLowStockAlert, setShowLowStockAlert] = useState(true);

	useEffect(() => {
		fetchProducts();
	}, [fetchProducts]);

	// Get unique categories from products
	const categories = useMemo(() => {
		const unique = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
		return ["All", ...unique];
	}, [products]);

	// Detect low stock products (quantity < 10)
	const lowStockProducts = useMemo(() => products.filter((p) => (Number(p.quantity) || 0) < 10), [products]);

	// Compose a brief list of low-stock items with name and part number
	const lowStockSummary = useMemo(() => {
		if (lowStockProducts.length === 0) return "";
		const list = lowStockProducts
			.slice(0, 3)
			.map((p) => `${p.name || "Unnamed"} (${p.partNumber || "N/A"})`)
			.join(", ");
		const remaining = lowStockProducts.length - 3;
		return remaining > 0 ? `${list} and ${remaining} more` : list;
	}, [lowStockProducts]);

	// Filter products based on selected category
    const filteredProducts = useMemo(() => {
        const byCategory = selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory);
        const q = searchQuery.trim().toLowerCase();
        if (!q) return byCategory;
        return byCategory.filter((p) =>
            (p.name || "").toLowerCase().includes(q) || (p.partNumber || "").toLowerCase().includes(q)
        );
    }, [products, selectedCategory, searchQuery]);

	const textColor = useColorModeValue("black", "white");

	return (
		<Container maxW='container.xl' py={12}>
			<VStack spacing={5}>
				{showLowStockAlert && lowStockProducts.length > 0 && (
					<Alert status="warning" borderRadius="md">
						<AlertIcon />
					<Text flex="1">Low stock: {lowStockProducts.length} {lowStockProducts.length === 1 ? "item" : "items"} below 10 — {lowStockSummary}</Text>
						<CloseButton onClick={() => setShowLowStockAlert(false)} />
					</Alert>
				)}
				<Text
					fontSize={"30"}
					fontWeight={"bold"}
					fontFamily={"Comic Sans MS"}
					color={textColor}
					textAlign={"center"}
				>
					Current Products
				</Text>

                {/* Filter + Report + Create Button Row */}
				<HStack w="full" justify="space-between" flexWrap="wrap">
                    {categories.length > 1 && (
                        <HStack spacing={4} w={{ base: "100%", md: "auto" }}>
                            <Select
                                w={{ base: "100%", md: "250px" }}
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                border ={"1px solid #518bf7"}
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </Select>
                            <Input
                                w={{ base: "100%", md: "320px" }}
                                placeholder="Search by name or part number"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                border ={"1px solid #518bf7"}
                            />
                        </HStack>
                    )}

                    <HStack spacing={4}>
                        <Link to={"/inventory-report"}>
                            <Button colorScheme="blue">Inventory Report</Button>
                        </Link>
                        <Link to={"/create"}>
                            <Button colorScheme="blue" leftIcon={<PlusSquareIcon fontSize={20} />}>
                                Create Product
                            </Button>
                        </Link>
                    </HStack>
				</HStack>

				<SimpleGrid columns={4} spacing={10} w={"full"} >
					{filteredProducts.map((product) => (
						<ProductCard key={product._id} product={product} />
					))}
				</SimpleGrid>

				{filteredProducts.length === 0 && (
					<Text fontSize='xl' textAlign={"center"} fontWeight='bold' color='gray.500'>
						No products found 😢{" "}
						<Link to={"/create"}>
							<Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
								Create a product
							</Text>
						</Link>
					</Text>
				)}
			</VStack>
		</Container>
	);
};

export default HomePage;

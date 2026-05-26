import { useEffect, useMemo } from "react";
import { Box, Button, Container, Heading, Table, Tbody, Td, Th, Thead, Tr, useColorModeValue } from "@chakra-ui/react";
import { useProductStore } from "../store/product";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const InventoryReport = () => {
  const { products, fetchProducts } = useProductStore();

  useEffect(() => {
    if (!products || products.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, products]);

  const sortedByCategory = useMemo(() => {
    const copy = [...products];
    copy.sort((a, b) => {
      const catA = (a.category || "").localeCompare(b.category || "");
      if (catA !== 0) return catA;
      return (a.name || "").localeCompare(b.name || "");
    });
    return copy;
  }, [products]);

  const handleGeneratePdf = async () => {
    const doc = new jsPDF({ orientation: "landscape" });
    const title = "Inventory Report";
    doc.setFontSize(18);
    doc.text(title, 14, 16);

    const head = [["Name", "Part Number", "Price", "Company", "Availability", "Category"]];
    const body = sortedByCategory.map((p) => [
      p.name || "",
      p.partNumber || "",
      typeof p.price === "number" ? p.price.toFixed(2) : String(p.price || ""),
      p.company || "",
      typeof p.quantity === "number" ? String(p.quantity) : String(p.quantity || ""),
      p.category || "",
    ]);

    autoTable(doc, {
      head,
      body,
      startY: 22,
      styles: { fontSize: 9 },
      headStyles: { fillColor: [33, 150, 243] },
      columnStyles: {
        0: { cellWidth: 60 },
        1: { cellWidth: 35 },
        2: { cellWidth: 25 },
        3: { cellWidth: 40 },
        4: { cellWidth: 30 },
        5: { cellWidth: 35 },
      },
      didDrawPage: (data) => {
        const pageSize = doc.internal.pageSize;
        const pageWidth = pageSize.getWidth();
        const footer = `Page ${doc.getNumberOfPages()}`;
        doc.setFontSize(10);
        doc.text(footer, pageWidth - 20, pageSize.getHeight() - 10);
      },
    });

    doc.save("inventory_report.pdf");
  };

  return (
    <Container maxW={"container.xl"} py={10}>
      <Heading mb={6} color={useColorModeValue("black", "white")}>
        Inventory Report
      </Heading>
      <Box mb={4}>
        <Button colorScheme="purple" onClick={handleGeneratePdf}>
          Generate PDF
        </Button>
      </Box>
      <Box bg={useColorModeValue("white", "gray.800")} p={4} rounded="md" shadow="md">
        <Table size="sm" variant="striped" colorScheme="gray">
          <Thead>
            <Tr>
              <Th>Name</Th>
              <Th>Part Number</Th>
              <Th isNumeric>Price</Th>
              <Th>Company</Th>
              <Th isNumeric>Availability</Th>
              <Th>Category</Th>
            </Tr>
          </Thead>
          <Tbody>
            {sortedByCategory.map((p) => (
              <Tr key={p._id}>
                <Td>{p.name}</Td>
                <Td>{p.partNumber}</Td>
                <Td isNumeric>{typeof p.price === "number" ? p.price.toFixed(2) : p.price}</Td>
                <Td>{p.company}</Td>
                <Td isNumeric>{p.quantity}</Td>
                <Td>{p.category}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>
    </Container>
  );
};

export default InventoryReport;



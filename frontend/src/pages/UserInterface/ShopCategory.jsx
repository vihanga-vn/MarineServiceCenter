import React, { useEffect, useMemo, useState } from "react";
import "./CSS/ShopCategory.css";
import { useProductStore } from "../../store/product";
import bannerImage from "../../Components/Assets/yamahaBanner.jpg"; 
import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard";

const ShopCategory = ( ) => {
  const { products, fetchProducts } = useProductStore();
  const [selectedCategory, setSelectedCategory] = useState(""); // selected category
  const [categories, setCategories] = useState([]); // list of unique categories
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchProducts(); // fetch all products from backend
  }, [fetchProducts]);

  useEffect(() => {
    // Extract unique categories from products
    const uniqueCategories = [
      ...new Set(products.map((p) => p.category || "Uncategorized")),
    ];
    setCategories(uniqueCategories);
  }, [products]);

  // Filter products based on selected category and search query
  const filteredProducts = useMemo(() => {
    const byCategory = selectedCategory === "" || selectedCategory === "All"
      ? products
      : products.filter((p) => (p.category || "Uncategorized") === selectedCategory);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return byCategory;
    return byCategory.filter((p) =>
      (p.name || "").toLowerCase().includes(q) || (p.partNumber || "").toLowerCase().includes(q)
    );
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="shop-category">
      <img className="shopcategory-banner" src={bannerImage} alt="Banner" />

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing {filteredProducts.length}</span> products
        </p>

        {/* Category Selection */}
        {categories.length > 0 && (
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>

            <input
              type="text"
              placeholder="Search by name or part number"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ padding: "8px 10px", border: "1px solid #518bf7", borderRadius: "6px", minWidth: "260px" }}
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="shopcategory-products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="product-card-link"
              style={{ display: "block", textDecoration: "none", color: "inherit" }}
            >
              <ProductCard product={product} hideActions={true} />
            </Link>
          ))
        ) : (
          <p className="no-products">No products available.</p>
        )}
      </div>
    </div>
  );
};

export default ShopCategory;

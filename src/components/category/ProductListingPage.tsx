import React from "react";
// Assuming your ProductCard component is ready
// Assuming you have a list of product data
import ProductCard from "../product/ProductCard";
import { products } from "@/data/product";
import CategoryFilter from "./CategoryFilter";
const ProductListingPage = () => {
  // Mock data to represent the product details shown in the image
  const exampleProductDetails = {
    // These details will vary depending on your actual data structure
    name: "Enticing Petite Drop Earrings",
    price: "Rs. 58,298/-",
    discount: "20% Off",
    imageUrl: "/path/to/image.jpg", // Replace with actual image path
    // Other product details...
  };

  // Mock array for the grid, using the same product details repeatedly
  // to match the image structure where some products look identical.
  const displayedProducts = products.slice(0, 6);

  // --- Filter and Sorting Header Components ---
  const FilterPill = ({ label, value }) => (
    <span
      style={{
        backgroundColor: "#f8e8e8",
        color: "#a03d6d",
        border: "1px solid #a03d6d",
        padding: "4px 8px",
        borderRadius: "4px",
        marginRight: "8px",
        display: "inline-flex",
        alignItems: "center",
        fontSize: "14px",
      }}
    >
      {label}: {value}
      <span
        style={{ marginLeft: "8px", cursor: "pointer", fontWeight: "bold" }}
      >
        &times;
      </span>
    </span>
  );

  const SortDropdown = () => (
    <div style={{ display: "flex", alignItems: "center" }}>
      <span style={{ marginRight: "8px", fontSize: "14px" }}>Sort by:</span>
      <select
        defaultValue="Default Sorting"
        style={{ padding: "4px", border: "1px solid #ccc" }}
      >
        <option>Default Sorting</option>
        {/* Add more sorting options here */}
      </select>
    </div>
  );

  return (
    <>
      <div className="flex">
          <CategoryFilter />
          <div className="flex-1  text-black">
            {/* 1. Top Header Row: Results Count and Sorting */}
            <header
        
              className="flex flex-col sm:flex-row justify-between gap-2 items-start py-3"
            >
              <p style={{ margin: 0, fontSize: "14px" }}>
                Showing 1-12 of 7937 results
              </p>
              <SortDropdown />
            </header>
            {/* 2. Active Filters Row */}
            {/* <section
             className="flex flex-col sm:flex-row pb-5"
            >
              <span
                style={{
                  fontWeight: "bold",
                  marginRight: "10px",
                  fontSize: "14px",
                }}
              >
                Active Filter:
              </span>
              <div className="flex">
                  <FilterPill label="Price" value="Rs.10000 - Rs.40598" />
                  <FilterPill label="Best Seller" value="" />
                  <FilterPill label="In Stock" value="" />
              </div>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "#a03d6d",
                  cursor: "pointer",
                  textDecoration: "underline",
                  fontSize: "14px",
                }}
              >
                Clear All
              </button>
            </section> */}
            {/* 3. Product Grid */}
            <main
            //   style={{
            //     display: "grid",
            //     gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            //     gap: "20px",
            //   }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 "
            >
              {/*
              Iterate over your products data and render a ProductCard for each.
          
              NOTE: I am using the mock `exampleProductDetails` just to ensure
              the prop is passed, but you should use the actual product from the map.
            */}
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </main>
          </div>
      </div>
    </>
  );
};

export default ProductListingPage;

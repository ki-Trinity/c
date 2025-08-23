"use client";

import { useEffect, useState } from "react";
import ProductFilters from "./components/ProductFilters";
import ProductList from "./components/ProductList";
import ProductSearch from "./components/ProductSearch";
import ProductSort from "./components/ProductSort";
import EmptyState from "./components/EmptyState";
import { Button } from "@/components/ui/button";

// Product type
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  imageUrl: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("popularity");
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [rating, setRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(10000);

  // Fetch products from backend
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_URL
            ? `${process.env.NEXT_PUBLIC_API_URL}/products`
            : "http://localhost:4000/products"
        );
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
        setFilteredProducts(data);

        // Extract unique categories
        const uniqueCategories: string[] = Array.from(
         new Set(products.map((p) => p.category))
          );

        setCategories(uniqueCategories);

        // Get max price dynamically
        const max = Math.max(...data.map((p: Product) => p.price));
        setMaxPrice(max);
        setPriceRange([0, max]);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    fetchProducts();
  }, []);

  // Filtering logic
  useEffect(() => {
    let results = [...products];

    // Search
    if (searchTerm) {
      results = results.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Categories
    if (selectedCategories.length > 0) {
      results = results.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    // Price range
    results = results.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Rating
    if (rating > 0) {
      results = results.filter((p) => p.rating >= rating);
    }

    // Sorting
    switch (sortOption) {
      case "price-asc":
        results.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        results.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        results.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        results.sort((a, b) => b.id.localeCompare(a.id));
        break;
      default:
        break;
    }

    setFilteredProducts(results);
  }, [searchTerm, selectedCategories, priceRange, rating, sortOption, products]);

  // Reset filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setPriceRange([0, maxPrice]);
    setRating(0);
    setSortOption("popularity");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button variant="outline" onClick={clearFilters}>
          Reset Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <ProductFilters
          clearFilters={clearFilters}
          categories={categories}
          selectedCategories={selectedCategories}
          handleCategoryToggle={(category: string) =>
            setSelectedCategories((prev) =>
              prev.includes(category)
                ? prev.filter((c) => c !== category)
                : [...prev, category]
            )
          }
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          maxPrice={maxPrice}
          rating={rating}
          setRating={setRating}
        />

        {/* Products + Controls */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <ProductSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
            <ProductSort
              sortOption={sortOption}
              setSortOption={setSortOption}
            />
          </div>

          {filteredProducts.length === 0 ? (
            <EmptyState clearFilters={clearFilters} />
          ) : (
            <ProductList products={filteredProducts} />
          )}
        </div>
      </div>
    </div>
  );
}

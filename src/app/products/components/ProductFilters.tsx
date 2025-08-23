import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

interface Props {
  clearFilters: () => void;
  categories: string[];
  selectedCategories: string[];
  handleCategoryToggle: (category: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  maxPrice: number;
  rating: number;
  setRating: (rating: number) => void;
}

export default function ProductFilters({
  clearFilters,
  categories,
  selectedCategories,
  handleCategoryToggle,
  priceRange,
  setPriceRange,
  maxPrice,
  rating,
  setRating,
}: Props) {
  return (
    <div className="p-4 border rounded-2xl shadow-sm">
      <h3 className="text-lg font-semibold mb-3">Filters</h3>

      {/* Categories */}
      <div className="mb-4">
        <h4 className="font-medium">Categories</h4>
        {categories.map((category) => (
          <div key={category} className="flex items-center">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => handleCategoryToggle(category)}
              className="mr-2"
            />
            <label>{category}</label>
          </div>
        ))}
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <h4 className="font-medium">Price Range</h4>
        <Slider
          value={priceRange}
          min={0}
          max={maxPrice}
          step={50}
          onValueChange={(val) => setPriceRange([val[0], val[1]])}
        />
        <p className="text-sm mt-2">
          ${priceRange[0]} - ${priceRange[1]}
        </p>
      </div>

      {/* Rating */}
      <div className="mb-4">
        <h4 className="font-medium">Minimum Rating</h4>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border p-2 rounded w-full"
        >
          <option value={0}>Any</option>
          <option value={1}>1 ⭐</option>
          <option value={2}>2 ⭐⭐</option>
          <option value={3}>3 ⭐⭐⭐</option>
          <option value={4}>4 ⭐⭐⭐⭐</option>
          <option value={5}>5 ⭐⭐⭐⭐⭐</option>
        </select>
      </div>

      <Button variant="outline" onClick={clearFilters} className="w-full">
        Reset Filters
      </Button>
    </div>
  );
}

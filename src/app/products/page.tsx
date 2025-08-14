
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { products, categories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Star, ListFilter } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';

const StarRatingFilter = ({ selected, onSelect }: { selected: number, onSelect: (rating: number) => void }) => {
    return (
        <div className="flex items-center gap-1">
            {[5, 4, 3, 2, 1].map(rating => (
                <button key={rating} onClick={() => onSelect(rating)} className="flex items-center gap-1 text-sm text-muted-foreground p-1 rounded-md hover:bg-accent">
                    <span>{rating}</span>
                    <Star className={`h-4 w-4 ${selected >= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`} />
                </button>
            ))}
        </div>
    )
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');
  const initialSearch = searchParams.get('search');
  
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortOption, setSortOption] = useState('popularity');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [rating, setRating] = useState(0);
  const [searchTerm, setSearchTerm] = useState(initialSearch || '');

  const maxPrice = useMemo(() => Math.max(...products.map(p => p.price)), []);

  const handleFilterChange = () => {
    let tempProducts = [...products];

    // Search filter
    if (searchTerm) {
        tempProducts = tempProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.seller.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // Category filter
    if (selectedCategories.length > 0) {
        tempProducts = tempProducts.filter(p => selectedCategories.includes(p.category));
    }

    // Price filter
    tempProducts = tempProducts.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Rating filter
    if (rating > 0) {
        tempProducts = tempProducts.filter(p => p.rating >= rating);
    }
    
    // Sorting
    switch (sortOption) {
        case 'price-asc':
            tempProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            tempProducts.sort((a, b) => b.price - a.price);
            break;
        case 'popularity':
            tempProducts.sort((a, b) => b.reviews - a.reviews);
            break;
        case 'newest':
            // Assuming higher ID means newer
            tempProducts.sort((a, b) => parseInt(b.id) - parseInt(a.id));
            break;
        case 'rating':
            tempProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            break;
    }

    setFilteredProducts(tempProducts);
  };
  
  // Call filter change on dependency update
  useEffect(() => {
    handleFilterChange();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategories, priceRange, rating, sortOption, searchTerm]);

  useEffect(() => {
    const categoryFromURL = searchParams.get('category');
    if (categoryFromURL && !selectedCategories.includes(categoryFromURL)) {
        setSelectedCategories([categoryFromURL]);
    }
    const searchFromURL = searchParams.get('search');
    if (searchFromURL) {
      setSearchTerm(searchFromURL);
    }
  }, [searchParams, selectedCategories]);


  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev => 
        prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  }

  const Filters = () => (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Category</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {categories.map(cat => (
                    <Button
                        key={cat.id}
                        variant={selectedCategories.includes(cat.name) ? "default" : "outline"}
                        className="w-full justify-start"
                        onClick={() => handleCategoryToggle(cat.name)}
                    >
                        {cat.name}
                    </Button>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Price Range</CardTitle>
            </CardHeader>
            <CardContent className="px-4 pt-4">
                <Slider
                    value={priceRange}
                    min={0}
                    max={maxPrice}
                    step={10}
                    onValueChange={setPriceRange}
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Rating</CardTitle>
            </CardHeader>
            <CardContent>
               <StarRatingFilter selected={rating} onSelect={setRating} />
            </CardContent>
        </Card>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
            <h1 className="text-4xl font-bold font-headline mb-2">All Products</h1>
            <p className="text-muted-foreground">Browse our entire collection of curated products.</p>
        </div>
        <div className="grid lg:grid-cols-4 gap-8 items-start">
            <aside className="hidden lg:block lg:col-span-1 sticky top-24">
                <Filters />
            </aside>

            <main className="lg:col-span-3">
                <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                    <p className="text-muted-foreground">{filteredProducts.length} products found</p>
                    
                     <Input 
                        type="search"
                        placeholder="Search within results..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full sm:w-auto"
                    />

                    <div className="flex items-center gap-4">
                         <div className="lg:hidden">
                            <Sheet>
                                <SheetTrigger asChild>
                                <Button variant="outline" size="icon">
                                    <ListFilter className="h-5 w-5" />
                                    <span className="sr-only">Open filters</span>
                                </Button>
                                </SheetTrigger>
                                <SheetContent side="left">
                                    <div className="py-8">
                                        <h3 className="text-xl font-semibold mb-6">Filters</h3>
                                        <Filters />
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                        <Select value={sortOption} onValueChange={setSortOption}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="popularity">Popularity</SelectItem>
                                <SelectItem value="newest">Newest</SelectItem>
                                <SelectItem value="rating">Top Rated</SelectItem>
                                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                     <Card>
                        <CardContent className="p-8 text-center">
                            <p className="text-xl text-muted-foreground">No products match your filters.</p>
                        </CardContent>
                    </Card>
                )}
            </main>
        </div>
    </div>
  );
}


'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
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
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetClose
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ListFilter, X } from 'lucide-react';
import Filters from '@/components/Filters';

export default function ProductsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const maxPrice = useMemo(() => Math.max(...products.map(p => p.price), 1500), []);

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(searchParams.getAll('category') || []);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    Number(searchParams.get('minPrice')) || 0,
    Number(searchParams.get('maxPrice')) || maxPrice
  ]);
  const [rating, setRating] = useState(Number(searchParams.get('rating')) || 0);
  const [sortOption, setSortOption] = useState(searchParams.get('sort') || 'popularity');

  const createQueryString = (params: Record<string, any>) => {
    const newSearchParams = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(params)) {
        if (value === null || value === '' || (Array.isArray(value) && value.length === 0)) {
            newSearchParams.delete(key);
        } else if (key === 'category') {
            newSearchParams.delete('category');
            value.forEach((cat: string) => newSearchParams.append('category', cat));
        }
         else {
            newSearchParams.set(key, String(value));
        }
    }
    return newSearchParams.toString();
  };

  useEffect(() => {
    const params: Record<string, any> = {
        search: searchTerm || null,
        category: selectedCategories.length > 0 ? selectedCategories : null,
        rating: rating > 0 ? rating : null,
        sort: sortOption !== 'popularity' ? sortOption : null,
        minPrice: priceRange[0] > 0 ? priceRange[0] : null,
        maxPrice: priceRange[1] < maxPrice ? priceRange[1] : null,
    };
    
    // Only set price params if they differ from the default
    if (priceRange[0] === 0) params.minPrice = null;
    if (priceRange[1] === maxPrice) params.maxPrice = null;

    const queryString = createQueryString(params);
    router.push(`${pathname}?${queryString}`, { scroll: false });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, selectedCategories, priceRange, rating, sortOption]);

  const filteredProducts = useMemo(() => {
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
            tempProducts.sort((a, b) => parseInt(b.id) - parseInt(a.id));
            break;
        case 'rating':
            tempProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            break;
    }

    return tempProducts;
  }, [searchTerm, selectedCategories, priceRange, rating, sortOption]);
  
  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev => 
        prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  }
  
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategories([]);
    setPriceRange([0, maxPrice]);
    setRating(0);
    setSortOption('popularity');
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
            <h1 className="text-4xl font-bold font-headline mb-2">Explore Products</h1>
            <div className="flex justify-between items-center">
                 <p className="text-muted-foreground">Find the perfect item from our curated collection.</p>
                 <div className="lg:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                            <ListFilter className="h-5 w-5" />
                            <span className="sr-only">Open filters</span>
                        </Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <SheetHeader className="flex flex-row items-center justify-between border-b pb-4">
                                <SheetTitle>Filters</SheetTitle>
                                 <SheetClose asChild>
                                    <Button variant="ghost" size="icon">
                                        <X className="h-5 w-5" />
                                    </Button>
                                </SheetClose>
                            </SheetHeader>
                            <div className="py-8 overflow-y-auto">
                                <Filters 
                                     clearFilters={clearFilters}
                                     categories={categories}
                                     selectedCategories={selectedCategories}
                                     handleCategoryToggle={handleCategoryToggle}
                                     priceRange={priceRange}
                                     setPriceRange={setPriceRange}
                                     maxPrice={maxPrice}
                                     rating={rating}
                                     setRating={setRating}
                                />
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </div>
        <div className="grid lg:grid-cols-4 gap-8 items-start">
            <aside className="hidden lg:block lg:col-span-1 sticky top-24">
                 <Filters 
                    clearFilters={clearFilters}
                    categories={categories}
                    selectedCategories={selectedCategories}
                    handleCategoryToggle={handleCategoryToggle}
                    priceRange={priceRange}
                    setPriceRange={setPriceRange}
                    maxPrice={maxPrice}
                    rating={rating}
                    setRating={setRating}
                />
            </aside>

            <main className="lg:col-span-3">
                <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                     <div className="w-full sm:max-w-xs">
                        <Input 
                            type="search"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <Label htmlFor="sort" className="hidden sm:block">Sort by:</Label>
                        <Select value={sortOption} onValueChange={setSortOption}>
                            <SelectTrigger className="w-[180px]" id="sort">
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
                <div className="bg-secondary/30 rounded-lg p-4 mb-6">
                    <p className="text-sm text-center text-muted-foreground">{filteredProducts.length} products found</p>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                     <div className="text-center py-16">
                        <h3 className="text-xl font-semibold">No Products Found</h3>
                        <p className="text-muted-foreground mt-2 mb-4">
                            We couldn&apos;t find any products matching your criteria.
                        </p>
                        <Button variant="link" onClick={clearFilters}>
                            Clear Filters
                        </Button>
                    </div>
                )}
            </main>
        </div>
    </div>
  );
}

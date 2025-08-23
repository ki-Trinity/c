
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Star } from 'lucide-react';
import type { Category } from '@/lib/types';

const StarRatingFilter = ({ selected, onSelect }: { selected: number, onSelect: (rating: number) => void }) => {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(rating => (
                    <button key={rating} onClick={() => onSelect(rating)} className="flex items-center gap-1 text-sm text-muted-foreground p-1 rounded-md hover:bg-accent">
                        <Star className={`h-5 w-5 ${selected >= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                    </button>
                ))}
            </div>
            {selected > 0 && (
                 <Button variant="ghost" size="sm" onClick={() => onSelect(0)}>
                    Clear
                </Button>
            )}
        </div>
    )
}

interface FiltersProps {
    clearFilters: () => void;
    categories: Category[];
    selectedCategories: string[];
    handleCategoryToggle: (category: string) => void;
    priceRange: [number, number];
    setPriceRange: (value: [number, number]) => void;
    maxPrice: number;
    rating: number;
    setRating: (rating: number) => void;
}

export default function Filters({
    clearFilters,
    categories,
    selectedCategories,
    handleCategoryToggle,
    priceRange,
    setPriceRange,
    maxPrice,
    rating,
    setRating
}: FiltersProps) {
  return (
    <div className="space-y-6">
        <Card>
             <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle>Filters</CardTitle>
                <Button variant="ghost" size="sm" onClick={clearFilters}>Clear all</Button>
            </CardHeader>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Category</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {categories.map(cat => (
                    <Button
                        key={cat.id}
                        variant={selectedCategories.includes(cat.name) ? "secondary" : "ghost"}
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
                    onValueChange={(value) => setPriceRange(value as [number, number])}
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
}

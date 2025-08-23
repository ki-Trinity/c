import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronDown, Clock } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/data";
import FlashSaleTimer from "@/components/FlashSaleTimer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-background">
      //hero section //
      <section className="bg-primary/50 B py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary-foreground/90 mb-4">
            Welcome to TradeFlow
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Your one-stop marketplace for discovering, buying, and selling unique products.
          </p>
          <div className="max-w-xl mx-auto flex items-center gap-2 bg-white p-2 rounded-lg shadow-lg">
            <Input
              type="search"
              placeholder="Search for products, brands, and more..."
              className="flex-grow border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </section>
    //
      <section className="py-12 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
            <h2 className="text-3xl font-bold font-headline text-foreground">Featured Products</h2>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground">Filter by:</span>
              <Button variant="outline" className="flex items-center gap-2">
                All Categories <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      //flah sale
      <section className="py-12 bg-red-600">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold font-headline text-foreground">Flash Sale!</h2>
            </div>
            <FlashSaleTimer />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.slice(4, 8).map((product) => (
              <ProductCard key={product.id} product={product} flashSale={true} />
            ))}
          </div>
        </div>
      </section>
            //cartegory
      <section className="py-12 bg-yellow-500">
        <div className="container mx-auto px-4">
           <h2 className="text-3xl font-bold font-headline text-center mb-8">Shop by Category</h2>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link key={category.id} href={`/products?category=${encodeURIComponent(category.name)}`} className="group text-center">
                <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center justify-center aspect-square transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl h-full">
                  <div className="text-4xl mb-2 text-primary">{category.icon}</div>
                  <h3 className="font-semibold text-foreground mt-auto">{category.name}</h3>
                </div>
              </Link>
            ))}
           </div>
        </div>
      </section>
    </div>
  );
}

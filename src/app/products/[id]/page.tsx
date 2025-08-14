
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Heart,
  ShoppingCart,
  Star,
  StarHalf,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Tag,
  MessageSquare,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useCart } from '@/context/CartContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import SellerChat from '@/components/SellerChat';


const StarRating = ({ rating, reviews }: { rating: number; reviews: number }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          {[...Array(fullStars)].map((_, i) => (
            <Star key={`full-${i}`} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
          ))}
          {halfStar && <StarHalf className="h-5 w-5 text-yellow-400 fill-yellow-400" />}
          {[...Array(emptyStars)].map((_, i) => (
            <Star key={`empty-${i}`} className="h-5 w-5 text-gray-300 fill-gray-300" />
          ))}
        </div>
        <span className="text-muted-foreground text-sm">({reviews} reviews)</span>
      </div>
    );
  };

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.variants.size?.[0]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.variants.color?.[0]);
  const { addToCart } = useCart();

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize, selectedColor);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="w-full">
            <Carousel className="rounded-lg overflow-hidden shadow-lg">
                <CarouselContent>
                    {product.images.map((img, index) => (
                    <CarouselItem key={index}>
                        <Image
                        src={img}
                        alt={`${product.name} image ${index + 1}`}
                        width={800}
                        height={800}
                        className="w-full h-auto aspect-square object-cover"
                        data-ai-hint="product image"
                        />
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
            </Carousel>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
            <div className="flex items-center gap-4 flex-wrap">
              <StarRating rating={product.rating} reviews={product.reviews} />
              <Separator orientation="vertical" className="h-5" />
              <Badge variant={product.stock > 0 ? "secondary" : "destructive"}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </Badge>
            </div>
            <p className="text-4xl font-bold text-primary mt-2">${product.price.toFixed(2)}</p>
          </div>
          
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          
          {product.variants.size && product.variants.size.length > 0 && (
            <div className="flex flex-col gap-3">
              <h3 className="font-semibold text-lg">Size</h3>
              <div className="flex gap-2 flex-wrap">
                {product.variants.size.map((size) => (
                  <Button key={size} variant={selectedSize === size ? 'default' : 'outline'} onClick={() => setSelectedSize(size)}>
                    {size}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {product.variants.color && product.variants.color.length > 0 && (
            <div className="flex flex-col gap-3">
              <h3 className="font-semibold text-lg">Color</h3>
              <div className="flex gap-2 flex-wrap">
                {product.variants.color.map((color) => (
                  <Button key={color} variant={selectedColor === color ? 'default' : 'outline'} onClick={() => setSelectedColor(color)}>
                    {color}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <Separator />
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" className="flex-grow" disabled={product.stock === 0} onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline">
              <Heart className="mr-2 h-5 w-5" />
              Add to Wishlist
            </Button>
          </div>

          <div className="rounded-lg border bg-card text-card-foreground p-4 space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <p className="font-semibold">Seller: {product.seller.name}</p>
                <StarRating rating={product.seller.rating} reviews={product.seller.reviews} />
            </div>
             <div className="flex items-center gap-3 flex-wrap">
                <Tag className="h-6 w-6 text-primary" />
                <p>Category: <Badge variant="outline">{product.category}</Badge> / <Badge variant="outline">{product.subcategory}</Badge></p>
            </div>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="link" className="p-0 h-auto">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Contact Seller
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Chat with {product.seller.name}</DialogTitle>
                    </DialogHeader>
                    <SellerChat sellerName={product.seller.name} />
                </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}

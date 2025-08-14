
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Heart,
  ShoppingCart,
  Star,
  StarHalf,
  ShieldCheck,
  Tag,
  MessageSquare,
  Truck,
  Calendar,
  Undo2,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { useCart } from '@/context/CartContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import SellerChat from '@/components/SellerChat';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProductReviews from '@/components/ProductReviews';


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
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
 
  useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap())
 
    const handleSelect = (api: CarouselApi) => {
      setCurrent(api.selectedScrollSnap())
    }

    api.on("select", handleSelect)
 
    return () => {
      api.off("select", handleSelect)
    }
  }, [api])

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    addToCart(product, 1, selectedSize, selectedColor);
    router.push('/checkout');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    const img = e.currentTarget.querySelector('img');
    if (img) {
      img.style.transformOrigin = `${x}% ${y}%`;
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const img = e.currentTarget.querySelector('img');
    if (img) {
      img.style.transform = 'scale(2)';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const img = e.currentTarget.querySelector('img');
    if (img) {
      img.style.transform = 'scale(1)';
      img.style.transformOrigin = 'center center';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="w-full flex flex-col gap-4">
            <Carousel setApi={setApi} className="rounded-lg overflow-hidden shadow-lg">
                <CarouselContent>
                    {product.images.map((img, index) => (
                    <CarouselItem key={index}>
                        <Card>
                             <CardContent className="p-0">
                                <div 
                                    className="aspect-square relative overflow-hidden rounded-lg cursor-zoom-in"
                                    onMouseMove={handleMouseMove}
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <Image
                                        src={img}
                                        alt={`${product.name} image ${index + 1}`}
                                        fill
                                        className="w-full h-auto object-cover transition-transform duration-300 ease-in-out"
                                        data-ai-hint="product image"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
            </Carousel>
             <Carousel className="w-full max-w-full">
                <CarouselContent className="-ml-2">
                    {product.images.map((img, index) => (
                    <CarouselItem key={index} onMouseDown={() => api?.scrollTo(index)} className="pl-2 basis-1/4 cursor-pointer">
                       <div className={`p-1 rounded-md ${index === current ? 'ring-2 ring-primary' : ''}`}>
                         <Image
                            src={img}
                            alt={`${product.name} thumbnail ${index + 1}`}
                            width={200}
                            height={200}
                            className="w-full h-auto aspect-square object-cover rounded-md"
                            />
                       </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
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
            <Button size="lg" className="flex-grow" disabled={product.stock === 0} onClick={handleBuyNow} >
              Buy Now
            </Button>
             <Button size="lg" variant="secondary" className="flex-grow" disabled={product.stock === 0} onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline">
              <Heart className="mr-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-12">
        <Tabs defaultValue="details">
            <TabsList>
                <TabsTrigger value="details">Product Details</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({product.productReviews?.length || 0})</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-6">
                <div className="grid md:grid-cols-2 gap-8">
                     <div className="rounded-lg border bg-card text-card-foreground p-4 space-y-4">
                        <div className="flex items-center gap-3">
                            <Truck className="h-6 w-6 text-primary" />
                            <div>
                                <p className="font-semibold">Standard Delivery</p>
                                <p className="text-sm text-muted-foreground">Est. delivery: 2-4 business days. ($5.00)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Calendar className="h-6 w-6 text-primary" />
                            <div>
                                <p className="font-semibold">Next-Day Delivery</p>
                                <p className="text-sm text-muted-foreground">Available for orders placed before 2 PM. ($15.00)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Undo2 className="h-6 w-6 text-primary" />
                            <div>
                                <p className="font-semibold">Return Policy</p>
                                <p className="text-sm text-muted-foreground">Free returns within 30 days.</p>
                            </div>
                        </div>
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
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
                 <ProductReviews reviews={product.productReviews || []} />
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

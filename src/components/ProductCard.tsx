import Link from 'next/link';
import Image from 'next/image';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Star, StarHalf } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Badge } from './ui/badge';

interface ProductCardProps {
  product: Product;
  flashSale?: boolean;
}

const StarRating = ({ rating, reviews }: { rating: number; reviews: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1 text-sm text-muted-foreground">
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
        ))}
        {halfStar && <StarHalf className="h-4 w-4 text-yellow-400 fill-yellow-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300 fill-gray-300" />
        ))}
      </div>
      <span>({reviews})</span>
    </div>
  );
};

export default function ProductCard({ product, flashSale = false }: ProductCardProps) {
  const discountedPrice = flashSale ? product.price * 0.8 : product.price;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint="product image"
          />
        </Link>
        {flashSale && (
          <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">20% OFF</Badge>
        )}
        {product.stock === 0 ? (
          <Badge variant="outline" className="absolute top-2 right-2 bg-black text-white">Out of Stock</Badge>
        ) : product.stock < 10 && (
          <Badge variant="destructive" className="absolute top-2 right-2">Low Stock</Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg leading-tight mb-2">
          <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        <StarRating rating={product.rating} reviews={product.reviews} />
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center mt-auto">
        <div className="flex items-baseline gap-2">
          <p className={`text-xl font-bold ${flashSale ? 'text-destructive' : 'text-primary'}`}>
            ${discountedPrice.toFixed(2)}
          </p>
          {flashSale && (
            <p className="text-sm text-muted-foreground line-through">
              ${product.price.toFixed(2)}
            </p>
          )}
        </div>
        <Button size="sm" asChild disabled={product.stock === 0}>
          <Link href={`/products/${product.id}`}>
            View Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

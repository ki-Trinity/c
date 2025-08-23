import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  imageUrl: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="rounded-2xl shadow-md hover:shadow-lg transition">
      <CardHeader>
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={400}
          height={300}
          className="rounded-xl object-cover w-full h-48"
        />
      </CardHeader>
      <CardContent>
        <CardTitle className="text-lg">{product.name}</CardTitle>
        <p className="text-sm text-gray-600">{product.description}</p>
        <p className="text-xl font-bold mt-2">${product.price}</p>

        <div className="flex items-center mt-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < product.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

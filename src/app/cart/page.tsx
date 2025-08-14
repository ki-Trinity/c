import { products } from '@/lib/data';
import type { CartItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const cartItems: CartItem[] = [
  { product: products[0], quantity: 1, selectedColor: 'Space Gray', selectedSize: '15-inch' },
  { product: products[1], quantity: 2, selectedColor: 'Blue', selectedSize: 'M' },
];

const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
const shipping = 5.00;
const total = subtotal + shipping;

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-headline mb-8">Your Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <Card>
            <CardContent className="p-8 text-center">
                <p className="text-xl text-muted-foreground mb-4">Your cart is empty.</p>
                <Button asChild>
                    <Link href="/">Continue Shopping</Link>
                </Button>
            </CardContent>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.product.id} className="overflow-hidden">
                <CardContent className="p-4 flex gap-4 items-start">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    width={120}
                    height={120}
                    className="rounded-md object-cover"
                  />
                  <div className="flex-grow">
                    <Link href={`/products/${item.product.id}`} className="font-semibold text-lg hover:text-primary transition-colors">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                      {item.selectedSize && `, Size: ${item.selectedSize}`}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                        <Button variant="outline" size="icon" className="h-8 w-8">
                            <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-bold w-10 text-center">{item.quantity}</span>
                         <Button variant="outline" size="icon" className="h-8 w-8">
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end h-full justify-between">
                    <p className="font-bold text-lg">${(item.product.price * item.quantity).toFixed(2)}</p>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-5 w-5" />
                        <span className="sr-only">Remove item</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold">${shipping.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button size="lg" className="w-full" asChild>
                    <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

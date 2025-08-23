
'use client';

import { products } from "@/lib/data";
import type { Order } from "@/lib/types";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package } from "lucide-react";

const orders: Order[] = [
    {
        id: "ORDER-84521",
        date: "2024-05-15",
        items: [{product: products[0], quantity: 1, selectedColor: 'Space Gray', selectedSize: '15-inch'}],
        total: 1304.99,
        shipping: 5.00,
        status: 'Delivered'
    },
    {
        id: "ORDER-84520",
        date: "2024-05-10",
        items: [
            {product: products[2], quantity: 1, selectedColor: 'Gold'}, 
            {product: products[5], quantity: 2, selectedColor: 'Purple'}
        ],
        total: 584.48,
        shipping: 5.00,
        status: 'Shipped'
    }
]

const getStatusVariant = (status: Order['status']) => {
    switch (status) {
        case 'Delivered': return 'default';
        case 'Shipped': return 'secondary';
        case 'Processing': return 'outline';
        case 'Cancelled': return 'destructive';
        default: return 'outline';
    }
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
    const order = orders.find(o => o.id === params.id);

    if (!order) {
        notFound();
    }

    const subtotal = order.total - order.shipping;

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-6">
                <Button variant="outline" asChild>
                    <Link href="/account?tab=orders">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Orders
                    </Link>
                </Button>
            </div>
            <Card className="max-w-4xl mx-auto">
                <CardHeader>
                    <div className="flex flex-wrap justify-between items-center gap-2">
                        <div>
                            <CardTitle className="text-2xl">Order Details</CardTitle>
                            <CardDescription>Order ID: {order.id}</CardDescription>
                        </div>
                         <Badge variant={getStatusVariant(order.status)} className="text-base px-4 py-2">
                            <Package className="mr-2 h-5 w-5"/>
                            {order.status}
                        </Badge>
                    </div>
                     <p className="text-sm text-muted-foreground pt-2">Date: {order.date}</p>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {order.items.map(item => (
                            <div key={item.product.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                <Image src={item.product.images[0]} alt={item.product.name} width={80} height={80} className="rounded-md object-cover" />
                                <div>
                                    <p className="font-semibold">{item.product.name}</p>
                                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {item.selectedColor && `Color: ${item.selectedColor}`}
                                        {item.selectedSize && `, Size: ${item.selectedSize}`}
                                    </p>
                                </div>
                                </div>
                                <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                    <Separator className="my-6" />
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <h3 className="font-semibold mb-2">Shipping Address</h3>
                            <address className="not-italic text-muted-foreground">
                                Jane Doe<br />
                                456 Park Ave<br />
                                Anytown, USA 12345
                            </address>
                        </div>
                        <div>
                             <h3 className="font-semibold mb-2">Payment Method</h3>
                             <p className="text-muted-foreground">Visa ending in 1234</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <div className="w-full space-y-2">
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Shipping</span>
                            <span>${order.shipping.toFixed(2)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${order.total.toFixed(2)}</span>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}

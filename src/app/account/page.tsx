
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { products, categories } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import type { Order } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

const orders: Order[] = [
    {
        id: "ORDER-84521",
        date: "2024-05-15",
        items: [{product: products[0], quantity: 1}],
        total: 1299.99,
        shipping: 5.00,
        status: 'Delivered'
    },
    {
        id: "ORDER-84520",
        date: "2024-05-10",
        items: [{product: products[2], quantity: 1}, {product: products[5], quantity: 2}],
        total: 579.48,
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

export default function AccountPage() {
    const isLoggedIn = true; // Simulate logged in

    if (!isLoggedIn) {
        return (
            <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-16rem)]">
                <Card className="w-full max-w-md">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">Access Your Account</CardTitle>
                        <CardDescription>Please sign in or create an account to view your details.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        <Button asChild>
                            <Link href="/login">Sign In</Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/signup">Create Account</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold font-headline mb-8">My Account</h1>
            <Tabs defaultValue="profile">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                    <TabsTrigger value="profile">Profile & Security</TabsTrigger>
                    <TabsTrigger value="orders">Orders</TabsTrigger>
                    <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
                </TabsList>

                <TabsContent value="profile">
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Profile Information</CardTitle>
                                <CardDescription>Update your personal details here.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input id="name" defaultValue="Jane Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input id="email" type="email" defaultValue="jane.doe@example.com" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Default Address</Label>
                                    <Input id="address" defaultValue="456 Park Ave, Anytown, USA" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contact">Contact Number</Label>
                                    <Input id="contact" defaultValue="(987) 654-3210" />
                                </div>
                                <div className="flex justify-end">
                                    <Button>Save Changes</Button>
                                </div>
                            </CardContent>
                        </Card>
                         <div className="space-y-8">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Change Password</CardTitle>
                                    <CardDescription>For your security, we recommend choosing a strong password.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="current-password">Current Password</Label>
                                        <Input id="current-password" type="password" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="new-password">New Password</Label>
                                        <Input id="new-password" type="password" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                                        <Input id="confirm-password" type="password" />
                                    </div>
                                    <div className="flex justify-end">
                                        <Button>Update Password</Button>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Notification Settings</CardTitle>
                                    <CardDescription>Manage how you receive notifications.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="order-updates" className="flex flex-col space-y-1">
                                            <span>Order Status Updates</span>
                                            <span className="font-normal leading-snug text-muted-foreground">
                                                Receive updates about your order status.
                                            </span>
                                        </Label>
                                        <Switch id="order-updates" defaultChecked />
                                    </div>
                                     <div className="flex items-center justify-between">
                                        <Label htmlFor="promotions" className="flex flex-col space-y-1">
                                            <span>Promotions & Offers</span>
                                            <span className="font-normal leading-snug text-muted-foreground">
                                                Get notified about our latest deals.
                                            </span>
                                        </Label>
                                        <Switch id="promotions" />
                                    </div>
                                     <div className="flex items-center justify-between">
                                        <Label htmlFor="security-alerts" className="flex flex-col space-y-1">
                                            <span>Security Alerts</span>
                                            <span className="font-normal leading-snug text-muted-foreground">
                                                Get alerts for new logins or password changes.
                                            </span>
                                        </Label>
                                        <Switch id="security-alerts" defaultChecked />
                                    </div>
                                </CardContent>
                            </Card>
                         </div>
                    </div>
                </TabsContent>
                
                <TabsContent value="orders">
                    <Card>
                        <CardHeader>
                            <CardTitle>Order History</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {orders.map(order => (
                                <div key={order.id} className="border p-4 rounded-lg">
                                    <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                                        <div>
                                            <p className="font-semibold">Order ID: {order.id}</p>
                                            <p className="text-sm text-muted-foreground">Date: {order.date}</p>
                                        </div>
                                        <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                                    </div>
                                    <Separator className="my-2" />
                                    <p className="font-semibold">Total: ${order.total.toFixed(2)}</p>
                                    <Button variant="link" asChild className="p-0 h-auto mt-2">
                                        <Link href={`/account/orders/${order.id}`}>View Details</Link>
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="wishlist">
                     <Card>
                        <CardHeader>
                            <CardTitle>Your Wishlist</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.slice(3, 6).map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

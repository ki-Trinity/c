
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories, products } from "@/lib/data";
import { UploadCloud } from "lucide-react";
import GenerateDescription from "@/components/GenerateDescription";
import GenerateTitle from "@/components/GenerateTitle";
import { Textarea } from "@/components/ui/textarea";
import { notFound } from "next/navigation";
import Image from "next/image";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }
  
  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Edit Item</CardTitle>
          <CardDescription>Update the details below for your product.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          <div className="space-y-2">
            <Label htmlFor="product-name" className="text-lg font-semibold">Product Name</Label>
            <Input id="product-name" placeholder="e.g., Hand-crafted Leather Wallet" defaultValue={product.name} />
          </div>

          <GenerateTitle />
          
          <div className="space-y-2">
            <Label htmlFor="product-description" className="text-lg font-semibold">Product Description</Label>
            <Textarea
              id="product-description"
              name="description"
              placeholder="Describe your product in detail..."
              rows={6}
              defaultValue={product.description}
            />
          </div>

          <GenerateDescription />
          
          <div className="space-y-4">
            <Label htmlFor="images" className="text-lg font-semibold">Product Images</Label>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
              {product.images.map((img, index) => (
                <div key={index} className="relative aspect-square">
                  <Image src={img} alt={`Product image ${index+1}`} fill className="rounded-md object-cover" />
                </div>
              ))}
               <div className="border-2 border-dashed border-border rounded-lg p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-accent transition-colors aspect-square">
                  <UploadCloud className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-lg font-semibold">Category</Label>
              <Select defaultValue={categories.find(c => c.name === product.category)?.id}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price" className="text-lg font-semibold">Price ($)</Label>
              <Input id="price" type="number" placeholder="e.g., 49.99" defaultValue={product.price} />
            </div>
          </div>
          
           <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
                <Label htmlFor="stock" className="text-lg font-semibold">Stock Quantity</Label>
                <Input id="stock" type="number" placeholder="e.g., 100" defaultValue={product.stock} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="variants" className="text-lg font-semibold">Variants (Optional)</Label>
                <Input id="variants" placeholder="e.g., Small, Medium, Large (comma separated)" defaultValue={Object.values(product.variants).flat().join(', ')} />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button variant="outline">Cancel</Button>
            <Button size="lg">Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

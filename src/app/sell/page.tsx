import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/lib/data";
import { UploadCloud } from "lucide-react";
import GenerateDescription from "@/components/GenerateDescription";
import GenerateTitle from "@/components/GenerateTitle";
import { Textarea } from "@/components/ui/textarea";

export default function SellPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">List a New Item</CardTitle>
          <CardDescription>Fill out the details below to put your product up for sale.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          <div className="space-y-2">
            <Label htmlFor="product-name" className="text-lg font-semibold">Product Name</Label>
            <Input id="product-name" placeholder="e.g., Hand-crafted Leather Wallet" />
          </div>

          <GenerateTitle />
          
          <div className="space-y-2">
            <Label htmlFor="product-description" className="text-lg font-semibold">Product Description</Label>
            <Textarea
              id="product-description"
              name="description"
              placeholder="Describe your product in detail..."
              rows={6}
            />
          </div>

          <GenerateDescription />
          
          <div className="space-y-2">
            <Label htmlFor="images" className="text-lg font-semibold">Product Images</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-accent transition-colors">
              <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="font-semibold text-foreground">Click to upload or drag and drop</p>
              <p className="text-sm text-muted-foreground">SVG, PNG, JPG or GIF (max. 800x400px)</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-lg font-semibold">Category</Label>
              <Select>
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
              <Input id="price" type="number" placeholder="e.g., 49.99" />
            </div>
          </div>
          
           <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
                <Label htmlFor="stock" className="text-lg font-semibold">Stock Quantity</Label>
                <Input id="stock" type="number" placeholder="e.g., 100" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="variants" className="text-lg font-semibold">Variants (Optional)</Label>
                <Input id="variants" placeholder="e.g., Small, Medium, Large (comma separated)" />
            </div>
          </div>

          <div className="flex justify-end">
            <Button size="lg">List My Item</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

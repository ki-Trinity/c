"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud } from "lucide-react";
import { categories } from "@/lib/data";

export default function SellPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [variants, setVariants] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle image selection
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name || !description || !price || !category || !stock || !file) {
      setMessage("Please fill all required fields and upload an image.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("slug", name.toLowerCase().replace(/\s+/g, "-"));
    formData.append("description", description);
    formData.append("price", price);
    formData.append("categoryId", category);
    formData.append("inventory", stock);
    if (variants) formData.append("variants", variants);
    formData.append("image", file);

    try {
      setLoading(true);
      const res = await fetch("/products", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Product added successfully!");
        setName("");
        setDescription("");
        setPrice("");
        setCategory("");
        setStock("");
        setVariants("");
        setFile(null);
        setPreviewUrl(null);
      } else {
        setMessage(data.message || "Failed to add product.");
      }
    } catch (err) {
      setMessage("Error uploading product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <form onSubmit={handleSubmit}>
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-headline">List a New Item</CardTitle>
            <CardDescription>Fill out the details below to put your product up for sale.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Product Name */}
            <div className="space-y-2">
              <Label htmlFor="product-name" className="text-lg font-semibold">Product Name</Label>
              <Input value={name} onChange={e => setName(e.target.value)} id="product-name" placeholder="e.g., Hand-crafted Leather Wallet" required />
            </div>

            {/* Product Description */}
            <div className="space-y-2">
              <Label htmlFor="product-description" className="text-lg font-semibold">Product Description</Label>
              <Textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                id="product-description"
                placeholder="Describe your product in detail..."
                rows={6}
                required
              />
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <Label htmlFor="image" className="text-lg font-semibold">Product Image</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-accent transition-colors relative">
                <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="font-semibold text-foreground">Click to upload or drag and drop</p>
                <p className="text-sm text-muted-foreground">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                <input
                  type="file"
                  accept="image/*"
                  className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  required
                />
              </div>
              {previewUrl && <img src={previewUrl} alt="Preview" className="mt-4 max-h-48 object-contain" />}
            </div>

            {/* Category & Price */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="category" className="text-lg font-semibold">Category</Label>
                <Select value={category} onValueChange={setCategory} required>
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
                <Input value={price} onChange={e => setPrice(e.target.value)} id="price" type="number" placeholder="e.g., 49.99" required />
              </div>
            </div>

            {/* Stock & Variants */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="stock" className="text-lg font-semibold">Stock Quantity</Label>
                <Input value={stock} onChange={e => setStock(e.target.value)} id="stock" type="number" placeholder="e.g., 100" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="variants" className="text-lg font-semibold">Variants (Optional)</Label>
                <Input value={variants} onChange={e => setVariants(e.target.value)} id="variants" placeholder="e.g., Small, Medium, Large (comma separated)" />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button size="lg" type="submit" disabled={loading}>{loading ? "Uploading..." : "List My Item"}</Button>
            </div>

            {message && <p className="mt-4 text-center text-red-500">{message}</p>}
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

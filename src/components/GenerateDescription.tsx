"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { generateProductDescriptionAction } from "@/app/actions";

export default function GenerateDescription() {
  const [loading, setLoading] = useState(false);
  const [generatedDescription, setGeneratedDescription] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setGeneratedDescription("");
    const formData = new FormData(event.currentTarget);
    const keywords = formData.get("keywords") as string;
    const summary = formData.get("summary") as string;

    const result = await generateProductDescriptionAction({ keywords, summary, type: 'description' });
    
    setLoading(false);
    if (result.success && result.data) {
        setGeneratedDescription(result.data.generatedContent);
        toast({
            title: "Description generated!",
            description: "Your new product description is ready.",
        });
    } else {
        toast({
            title: "Error",
            description: result.error || "Failed to generate description.",
            variant: "destructive",
        });
    }
  };

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          AI-Powered Description
        </CardTitle>
        <CardDescription>
          Don't know what to write? Let our AI help you create an engaging description.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="keywords">Product Keywords</Label>
            <Input id="keywords" name="keywords" placeholder="e.g., leather, handmade, minimalist, bifold" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="summary">Brief Summary</Label>
            <Input id="summary" name="summary" placeholder="A wallet made from full-grain leather, stitched by hand." required />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Description"
            )}
          </Button>
        </form>
        
        <div className="mt-6 space-y-2">
            <Label htmlFor="product-description" className="text-lg font-semibold">Product Description</Label>
            <Textarea
              id="product-description"
              name="description"
              placeholder="Your product description will appear here..."
              rows={6}
              value={generatedDescription}
              onChange={(e) => setGeneratedDescription(e.target.value)}
            />
        </div>
      </CardContent>
    </Card>
  );
}

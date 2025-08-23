"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wand2, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { generateProductDescriptionAction } from "@/app/actions";

export default function GenerateDescription() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const keywords = formData.get("keywords") as string;
    const summary = formData.get("summary") as string;

    const result = await generateProductDescriptionAction({ keywords, summary, type: 'description' });
    
    setLoading(false);
    if (result.success && result.data) {
        const descriptionInput = document.getElementById('product-description') as HTMLTextAreaElement;
        if(descriptionInput) {
            descriptionInput.value = result.data.generatedContent;
        }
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
            <Label htmlFor="desc-keywords">Product Keywords</Label>
            <Input id="desc-keywords" name="keywords" placeholder="e.g., leather, handmade, minimalist, bifold" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="desc-summary">Brief Summary</Label>
            <Input id="desc-summary" name="summary" placeholder="A wallet made from full-grain leather, stitched by hand." required />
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
      </CardContent>
    </Card>
  );
}

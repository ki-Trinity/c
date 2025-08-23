
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wand2, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { generateProductDescriptionAction } from "@/app/actions";

export default function GenerateTitle() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const keywords = formData.get("keywords") as string;
    const summary = formData.get("summary") as string;

    const result = await generateProductDescriptionAction({ keywords, summary, type: 'title' });
    
    setLoading(false);
    if (result.success && result.data) {
        const productInput = document.getElementById('product-name') as HTMLInputElement;
        if(productInput) {
            productInput.value = result.data.generatedContent;
        }
        toast({
            title: "Title generated!",
            description: "Your new product title is ready.",
        });
    } else {
        toast({
            title: "Error",
            description: result.error || "Failed to generate title.",
            variant: "destructive",
        });
    }
  };

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          AI-Powered Title
        </CardTitle>
        <CardDescription>
          Provide keywords and a summary to generate a catchy product title. The generated title will automatically fill the "Product Name" field.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title-keywords">Product Keywords</Label>
            <Input id="title-keywords" name="keywords" placeholder="e.g., leather, handmade, minimalist, bifold" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title-summary">Brief Summary</Label>
            <Input id="title-summary" name="summary" placeholder="A wallet made from full-grain leather, stitched by hand." required />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Title"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

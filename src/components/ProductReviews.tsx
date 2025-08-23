
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Star } from 'lucide-react';
import type { Review } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';

const StarRatingDisplay = ({ rating }: { rating: number }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
        ))}
        {halfStar && <Star key="half" className="h-5 w-5 text-yellow-400 fill-yellow-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />
        ))}
      </div>
    );
};

const StarRatingInput = ({ rating, setRating }: { rating: number; setRating: (rating: number) => void }) => {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`h-8 w-8 cursor-pointer ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setRating(star)}
                />
            ))}
        </div>
    );
};

export default function ProductReviews({ reviews }: { reviews: Review[] }) {
    const [rating, setRating] = useState(0);

    const handleSubmitReview = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission, e.g., send to an API
        console.log('Review submitted');
    };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Customer Reviews</h2>
          <Dialog>
            <DialogTrigger asChild>
                <Button>Write a Review</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Write a Review</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                        <Label>Your Rating</Label>
                        <StarRatingInput rating={rating} setRating={setRating} />
                    </div>
                     <div>
                        <Label htmlFor="review-title">Review Title</Label>
                        <Input id="review-title" placeholder="What's most important to know?" />
                    </div>
                     <div>
                        <Label htmlFor="review-comment">Your Review</Label>
                        <Textarea id="review-comment" placeholder="What did you like or dislike?" />
                    </div>
                    <Button type="submit">Submit Review</Button>
                </form>
            </DialogContent>
          </Dialog>
        </div>

        {reviews.length === 0 ? (
            <p className="text-muted-foreground">There are no reviews for this product yet.</p>
        ) : (
            <div className="space-y-6">
            {reviews.map((review) => (
                <div key={review.id}>
                <div className="flex items-start gap-4">
                    <Avatar>
                        <AvatarImage src={review.reviewerImage} alt={review.reviewerName} />
                        <AvatarFallback>{review.reviewerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold">{review.reviewerName}</p>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <StarRatingDisplay rating={review.rating} />
                        </div>
                         <h4 className="font-semibold mt-2">{review.title}</h4>
                        <p className="text-muted-foreground mt-1">{review.comment}</p>
                    </div>
                </div>
                {reviews.indexOf(review) < reviews.length - 1 && <Separator className="my-6" />}
                </div>
            ))}
            </div>
        )}
      </CardContent>
    </Card>
  );
}

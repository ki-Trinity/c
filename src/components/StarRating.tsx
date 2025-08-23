
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  totalStars?: number;
}

export default function StarRating({ rating, reviewCount, totalStars = 5 }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
        ))}
        {halfStar && <Star key="half" className="h-5 w-5 text-yellow-400 fill-yellow-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className="text-muted-foreground text-sm">({reviewCount} reviews)</span>
      )}
    </div>
  );
}

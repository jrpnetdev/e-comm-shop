import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

export default function StarRating({
  rating,
  reviewCount,
  size = "sm",
}: StarRatingProps) {
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className="flex items-center gap-1.5" aria-label={`Rating: ${rating} out of 5${reviewCount !== undefined ? `, ${reviewCount} reviews` : ""}`}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${iconSize} ${
              star <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-neutral-200 text-neutral-200"
            }`}
          />
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className={`${textSize} text-neutral-500`}>
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}

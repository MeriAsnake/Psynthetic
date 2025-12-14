import { Star } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface IRatingProps {
    rating: number;
    maxRating?: number;
    size?: "sm" | "md" | "lg";
    showValue?: boolean;
    interactive?: boolean;
    onRatingChange?: (rating: number) => void;
    className?: string;
}

export function Rating({
    rating,
    maxRating = 5,
    size = "md",
    showValue = true,
    interactive = false,
    onRatingChange,
    className,
}: IRatingProps) {

    const [hoverRating, setHoverRating] = useState<number | null>(null)
    const [currentRating, setCurrentRating] = useState(rating)

    const displayRating = hoverRating ?? currentRating;

    const sizeClasses = {
        sm: "h-3.5 w-3.5",
        md: "h-4 w-4",
        lg: "h-5 w-5"
    }

    const textSizeClasses = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
    }

    const handleClick = (value: number) => {
        if (!interactive) return;
        setCurrentRating(value);
        onRatingChange?.(value)
    }

    const handleMounseEnter = (value: number) => {
        if (!interactive) return;
        setHoverRating(value)
    }

    const handleMouseLeave = (value: number) => {
        if (!interactive) return;
        setHoverRating(null)
    }

    return (
        <div className={cn("inline-flex items-center gap-1.5", className)}>
            <div className="flex items-center gap-0.5">
                {
                    Array.from({ length: maxRating }, (_, i) => {
                        const starValue = i + 1;
                        const isFilled = starValue <= displayRating;
                        const isPartiallyFilled = starValue > displayRating && starValue - 1 < displayRating;

                        return (
                            <button
                                key={i}
                                type="button"
                                onClick={() => handleClick(starValue)}
                                onMouseEnter={() => handleMounseEnter(starValue)}
                                onMouseLeave={() => handleMouseLeave}
                                disabled={!interactive}
                                className={cn(
                                    "relative transition-all duration-200 ease-out",
                                    interactive && "cursor-pointer hover:scale-110 active:scale-95",
                                    !interactive && "cursor-default",
                                )}
                                aria-label={`Rate ${starValue} out of ${maxRating}`}
                            >
                                {/* Background star (outline) */}
                                <Star className={cn(sizeClasses[size], "text-border transition-colors duration-200")} />

                                {/* Filled star overlay */}
                                <div
                                    className="absolute inset-0 overflow-hidden transition-all duration-200"
                                    style={{
                                        width: isPartiallyFilled
                                            ? `${((displayRating - (starValue - 1)) * 100).toFixed(0)}%`
                                            : isFilled
                                                ? "100%"
                                                : "0%",
                                    }}
                                >
                                    <Star
                                        className={cn(
                                            sizeClasses[size],
                                            "fill-current transition-colors duration-200",
                                            interactive && hoverRating !== null ? "text-accent" : "text-yellow-400",
                                        )}
                                    />
                                </div>
                            </button>
                        )
                    })}
            </div>

            {showValue && (
                <span className={cn("font-medium tabular-nums text-foreground", textSizeClasses[size])}>
                    {displayRating.toFixed(1)}
                </span>
            )}
        </div>
    )
}

interface RatingDisplayProps {
    rating: number
    maxRating?: number
    totalReviews?: number
    size?: "sm" | "md" | "lg"
    className?: string
}

export function RatingDisplay({ rating, maxRating = 5, totalReviews, size = "md", className }: RatingDisplayProps) {
    const textSizeClasses = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
    }

    return (
        <div className={cn("inline-flex items-center gap-2", className)}>
            <Rating rating={rating} maxRating={maxRating} size={size} showValue />
            {totalReviews !== undefined && (
                <span className={cn("text-muted-foreground", textSizeClasses[size])}>({totalReviews.toLocaleString()})</span>
            )}
        </div>
    )
}
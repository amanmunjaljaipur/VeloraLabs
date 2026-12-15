import { getIntroPricing } from "@/lib/pricing";
import { cn } from "@/lib/utils";

interface CoursePriceProps {
  price: string;
  size?: "compact" | "sm" | "md" | "lg";
  showBadge?: boolean;
  align?: "start" | "center";
  className?: string;
}

const sizeStyles = {
  compact: "text-xl font-bold",
  sm: "text-2xl font-bold",
  md: "text-3xl font-bold",
  lg: "text-4xl font-bold",
};

/**
 * Shows the one published price of the course (₹2,999 for AI Explorers).
 * The struck-through "list price", "% off" and "you save" lines were removed (15 Dec 2026):
 * the only price the site should state is the actual course price.
 */
export function CoursePrice({
  price,
  size = "md",
  align = "start",
  className,
}: CoursePriceProps) {
  const pricing = getIntroPricing(price);

  return (
    <div
      className={cn("space-y-1", align === "center" && "flex flex-col items-center text-center", className)}
      aria-label={`Price ${pricing.current}`}
    >
      <p
        className={cn(sizeStyles[size], "tabular-nums tracking-tight text-teal")}
        aria-label={`Price ${pricing.current}`}
      >
        {pricing.current}
      </p>
    </div>
  );
}
